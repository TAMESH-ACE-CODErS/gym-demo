/**
 * APEX IRON STUDIO — Google Apps Script lead backend.
 *
 * DEPLOY:
 * 1. Create a Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this file, save, run setupGymSheet() once (authorise).
 * 3. Deploy -> New deployment -> Web app.
 *    Execute as: Me | Who has access: Anyone
 * 4. Copy the /exec URL into VITE_SHEET_API_URL in Vercel.
 */

const SHEET_NAME = 'TrialLeads';

const HEADERS = [
  'id',
  'date',
  'time',
  'gym_name',
  'lead_name',
  'whatsapp_phone',
  'fitness_goal',
  'preferred_batch',
  'interested_plan',
  'bmi_summary',
  'status',
];

const STATUSES = ['New Lead', 'Contacted', 'Trial Completed', 'Joined', 'Not Interested'];

/** Run once from the Apps Script editor to create and format the leads tab. */
function setupGymSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setFontColor('#ffffff');
  headerRange.setBackground('#09090b');
  headerRange.setHorizontalAlignment('center');

  sheet.setFrozenRows(1);
  sheet.setColumnWidth(1, 190);
  sheet.setColumnWidth(2, 110);
  sheet.setColumnWidth(3, 100);
  sheet.setColumnWidth(4, 180);
  sheet.setColumnWidth(5, 170);
  sheet.setColumnWidth(6, 170);
  sheet.setColumnWidth(7, 190);
  sheet.setColumnWidth(8, 190);
  sheet.setColumnWidth(9, 190);
  sheet.setColumnWidth(10, 280);
  sheet.setColumnWidth(11, 150);

  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUSES, true)
    .setAllowInvalid(false)
    .setHelpText('Pick the current pipeline stage')
    .build();
  sheet.getRange(2, 11, 1000, 1).setDataValidation(statusRule);

  sheet.getRange(2, 1, 1000, HEADERS.length).setFontWeight('normal');

  return `Ready: ${SHEET_NAME} tab created with ${HEADERS.length} columns.`;
}

/** Return a healthcheck for the deployed web app. */
function doGet() {
  return jsonResponse({ ok: true, service: 'TrialLeads', headers: HEADERS });
}

/** Accepts text/plain JSON from the Vite frontend (no CORS preflight). */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Missing request body' }, 400);
    }

    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    const now = new Date();
    const row = [
      safe(data.id, 80) || Utilities.getUuid(),
      Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd'),
      Utilities.formatDate(now, Session.getScriptTimeZone(), 'HH:mm:ss'),
      safe(data.gym_name, 80),
      safe(data.lead_name, 120),
      safe(data.whatsapp_phone, 30),
      safe(data.fitness_goal, 160),
      safe(data.preferred_batch, 160),
      safe(data.interested_plan, 120),
      safe(data.bmi_summary, 300),
      'New Lead',
    ];

    if (!row[4] || !row[5]) {
      return jsonResponse({ ok: false, error: 'lead_name and whatsapp_phone are required' }, 400);
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ ok: true, id: row[0] });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error) }, 500);
  }
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    setupGymSheet();
    sheet = ss.getSheetByName(SHEET_NAME);
  }
  return sheet;
}

/** Kill spreadsheet formula injection and cap payload sizes. */
function safe(value, maxLength) {
  if (value === null || value === undefined) return '';
  let text = String(value).replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
  if (/^[=+@-]/.test(text)) text = "'" + text;
  return text;
}

function jsonResponse(payload, status) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
