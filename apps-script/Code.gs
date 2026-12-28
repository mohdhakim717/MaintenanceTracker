/**
 * Torque Threads — Vehicle Maintenance Tracker
 * Secured Google Apps Script Web App API (Database: Google Sheets)
 *
 * SECURITY MODEL:
 * - Zero secrets are hardcoded in this file.
 * - Configure Script Properties in Apps Script:
 *     Project Settings -> Script properties -> Add:
 *       1) SPREADSHEET_ID = <your Google Sheet ID>
 *       2) API_TOKEN      = <a long random secret passcode, e.g. 32+ chars>
 * - All data operations (including reads) require POST with a matching token
 *   in the JSON body so credentials are never leaked in URL query strings.
 * - Unauthenticated GET requests return no data.
 */

const SHEETS = {
  vehicles: {
    name: "Vehicles",
    headers: ["id", "name", "plate", "make", "model", "year", "type", "current_mileage", "unit", "notes", "created_at", "updated_at"]
  },
  logs: {
    name: "MaintenanceLogs",
    headers: ["id", "vehicle_id", "service_type", "title", "mileage", "cost", "workshop", "notes", "next_due_mileage", "interval_km", "date", "created_at"]
  },
  rules: {
    name: "MaintenanceRules",
    headers: ["id", "vehicle_id", "service_type", "label", "interval_km", "last_service_mileage", "last_service_date", "warning_threshold_km", "active", "notes"]
  },
  mileageLogs: {
    name: "MileageLogs",
    headers: ["id", "vehicle_id", "mileage", "date", "source", "notes", "created_at"]
  },
  settings: {
    name: "Settings",
    headers: ["key", "value", "description"]
  }
};

function getConfig() {
  const props = PropertiesService.getScriptProperties();
  const spreadsheetId = (props.getProperty("SPREADSHEET_ID") || "").trim();
  const apiToken = (props.getProperty("API_TOKEN") || "").trim();
  if (!spreadsheetId || !apiToken) {
    throw new Error("Missing Script Properties: set SPREADSHEET_ID and API_TOKEN in Project Settings.");
  }
  return { spreadsheetId, apiToken };
}

function safeEqual(a, b) {
  const sa = String(a || "");
  const sb = String(b || "");
  if (sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) {
    diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  }
  return diff === 0;
}

function getSpreadsheet(spreadsheetId) {
  return SpreadsheetApp.openById(spreadsheetId);
}

function ensureSheet(ss, config) {
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) {
    sheet = ss.insertSheet(config.name);
    sheet.getRange(1, 1, 1, config.headers.length).setValues([config.headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }
  const lastCol = Math.max(sheet.getLastColumn(), config.headers.length);
  const firstRow = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  const hasHeader = firstRow.some((v) => String(v).trim() !== "");
  if (!hasHeader) {
    sheet.getRange(1, 1, 1, config.headers.length).setValues([config.headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sheetToObjects(sheet, headers) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  const data = sheet.getRange(2, 1, lastRow - 1, headers.length).getValues();
  return data
    .filter((row) => row.some((cell) => cell !== "" && cell !== null && cell !== undefined))
    .map((row) => {
      const obj = {};
      headers.forEach((h, i) => {
        let val = row[i];
        if (val instanceof Date) val = val.toISOString();
        obj[h] = val;
      });
      return obj;
    });
}

function readAllData(ss) {
  const result = {};
  Object.keys(SHEETS).forEach((key) => {
    const cfg = SHEETS[key];
    const sheet = ensureSheet(ss, cfg);
    result[key] = sheetToObjects(sheet, cfg.headers);
  });
  result.meta = {
    spreadsheetName: ss.getName(),
    syncedAt: new Date().toISOString()
  };
  return result;
}

function writeObjectsToSheet(sheet, headers, rows) {
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, headers.length).clearContent();
  }
  if (!rows || !rows.length) return;
  const values = rows.map((item) => headers.map((h) => (item[h] === undefined || item[h] === null ? "" : item[h])));
  sheet.getRange(2, 1, values.length, headers.length).setValues(values);
}

function upsertRow(sheet, headers, keyField, obj) {
  const lastRow = sheet.getLastRow();
  const values = headers.map((h) => (obj[h] === undefined || obj[h] === null ? "" : obj[h]));
  if (lastRow > 1) {
    const keyCol = headers.indexOf(keyField) + 1;
    const keys = sheet.getRange(2, keyCol, lastRow - 1, 1).getValues().flat().map(String);
    const idx = keys.indexOf(String(obj[keyField]));
    if (idx !== -1) {
      sheet.getRange(idx + 2, 1, 1, headers.length).setValues([values]);
      return "updated";
    }
  }
  sheet.appendRow(values);
  return "inserted";
}

function deleteRowByKey(sheet, headers, keyField, keyVal) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  const keyCol = headers.indexOf(keyField) + 1;
  const keys = sheet.getRange(2, keyCol, lastRow - 1, 1).getValues().flat().map(String);
  const idx = keys.indexOf(String(keyVal));
  if (idx !== -1) {
    sheet.deleteRow(idx + 2);
    return true;
  }
  return false;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

// Block unauthenticated GET access completely so no data or metadata leaks.
function doGet() {
  return jsonResponse({
    ok: false,
    error: "Unauthorized. Use POST with a valid API token."
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const { spreadsheetId, apiToken } = getConfig();
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const body = JSON.parse(raw);

    if (!safeEqual(body.token, apiToken)) {
      return jsonResponse({ ok: false, error: "Unauthorized: invalid API token." });
    }

    const action = body.action || "";
    const payload = body.payload || {};
    const ss = getSpreadsheet(spreadsheetId);

    switch (action) {
      case "ping":
        return jsonResponse({
          ok: true,
          status: "connected",
          spreadsheetName: ss.getName(),
          serverTime: new Date().toISOString()
        });
      case "read_all":
        return jsonResponse({ ok: true, data: readAllData(ss) });
      case "sync_all": {
        if (payload.vehicles) writeObjectsToSheet(ensureSheet(ss, SHEETS.vehicles), SHEETS.vehicles.headers, payload.vehicles);
        if (payload.logs) writeObjectsToSheet(ensureSheet(ss, SHEETS.logs), SHEETS.logs.headers, payload.logs);
        if (payload.rules) writeObjectsToSheet(ensureSheet(ss, SHEETS.rules), SHEETS.rules.headers, payload.rules);
        if (payload.mileageLogs) writeObjectsToSheet(ensureSheet(ss, SHEETS.mileageLogs), SHEETS.mileageLogs.headers, payload.mileageLogs);
        if (payload.settings) writeObjectsToSheet(ensureSheet(ss, SHEETS.settings), SHEETS.settings.headers, payload.settings);
        return jsonResponse({ ok: true, action: action, syncedAt: new Date().toISOString() });
      }
      case "upsert_vehicle":
        return jsonResponse({ ok: true, result: upsertRow(ensureSheet(ss, SHEETS.vehicles), SHEETS.vehicles.headers, "id", payload), id: payload.id });
      case "delete_vehicle":
        return jsonResponse({ ok: true, deleted: deleteRowByKey(ensureSheet(ss, SHEETS.vehicles), SHEETS.vehicles.headers, "id", payload.id), id: payload.id });
      case "upsert_log":
        return jsonResponse({ ok: true, result: upsertRow(ensureSheet(ss, SHEETS.logs), SHEETS.logs.headers, "id", payload), id: payload.id });
      case "delete_log":
        return jsonResponse({ ok: true, deleted: deleteRowByKey(ensureSheet(ss, SHEETS.logs), SHEETS.logs.headers, "id", payload.id), id: payload.id });
      case "upsert_rule":
        return jsonResponse({ ok: true, result: upsertRow(ensureSheet(ss, SHEETS.rules), SHEETS.rules.headers, "id", payload), id: payload.id });
      case "delete_rule":
        return jsonResponse({ ok: true, deleted: deleteRowByKey(ensureSheet(ss, SHEETS.rules), SHEETS.rules.headers, "id", payload.id), id: payload.id });
      case "log_mileage":
        return jsonResponse({ ok: true, result: upsertRow(ensureSheet(ss, SHEETS.mileageLogs), SHEETS.mileageLogs.headers, "id", payload), id: payload.id });
      case "update_settings":
        writeObjectsToSheet(ensureSheet(ss, SHEETS.settings), SHEETS.settings.headers, payload.rows || []);
        return jsonResponse({ ok: true, action: action });
      default:
        return jsonResponse({ ok: false, error: "Unknown action: " + action });
    }
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
