/**
 * BM Group lightweight order register.
 * Bind this script to the private Google Sheet that should hold enquiries.
 */

const REQUESTS_SHEET_NAME = 'Requests';
const REQUEST_HEADERS = [
  'Request ID', 'Received At', 'Request Status', 'WhatsApp Handoff',
  'Customer Name', 'Phone', 'Email', 'Businesses', 'Services',
  'Service Requirements', 'Event / Hire Dates & Duration',
  'Location / Venue', 'Additional Notes', 'WhatsApp Message',
  'Language', 'Source'
];

/** Run once from Apps Script while signed in as the Sheet owner. */
function setupOrderRegister() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error('Open Apps Script from the BM Group Google Sheet (Extensions > Apps Script).');
  }
  spreadsheet.setSpreadsheetTimeZone('Africa/Dar_es_Salaam');
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());
  const sheet = getOrCreateRequestsSheet_(spreadsheet);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, REQUEST_HEADERS.length)
    .setFontWeight('bold')
    .setBackground('#102f5b')
    .setFontColor('#ffffff');
  [175, 155, 190, 250, 170, 130, 190, 220, 260, 360, 240, 210, 300, 440, 90, 170]
    .forEach(function (width, index) { sheet.setColumnWidth(index + 1, width); });
  return 'Order register is ready: ' + sheet.getName();
}

/** Health check only; this endpoint never returns spreadsheet records. */
function doGet() {
  return jsonOutput_({ ok: true, service: 'BM Group order register' });
}

/** Public write-only endpoint called by the BM Group website. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const raw = e && e.postData && e.postData.contents;
    if (!raw || raw.length > 30000) {
      return jsonOutput_({ ok: false, error: 'Invalid request.' });
    }

    const data = JSON.parse(raw);
    // Honeypot: silently discard automated submissions.
    if (cleanText_(data.website, 200)) return jsonOutput_({ ok: true });

    const customer = data.customer || {};
    const name = cleanText_(customer.name, 120);
    const phone = cleanText_(customer.phone, 50);
    const email = cleanText_(customer.email, 180);
    const location = cleanText_(data.location, 300);
    const whatsappMessage = cleanText_(data.whatsappMessage, 12000);

    if (!name || !phone || !location || !whatsappMessage) {
      return jsonOutput_({ ok: false, error: 'Required details are missing.' });
    }

    const businesses = Array.isArray(data.businesses)
      ? data.businesses.slice(0, 12).map(function (value) { return cleanText_(value, 120); }).filter(Boolean)
      : [];
    const services = Array.isArray(data.services) ? data.services.slice(0, 30) : [];
    const requirements = Array.isArray(data.requirements) ? data.requirements.slice(0, 60) : [];

    const serviceText = services.map(function (item) {
      const business = cleanText_(item && item.business, 120);
      const service = cleanText_(item && item.name, 160);
      return [business, service].filter(Boolean).join(' — ');
    }).filter(Boolean).join('\n');

    const requirementLines = requirements.map(function (item) {
      const business = cleanText_(item && item.business, 120);
      const service = cleanText_(item && item.service, 160);
      const label = cleanText_(item && item.label, 180);
      const value = cleanText_(item && item.value, 700);
      if (!label || !value) return '';
      const prefix = [business, service].filter(Boolean).join(' / ');
      return (prefix ? prefix + ' — ' : '') + label + ': ' + value;
    }).filter(Boolean);

    const timingLines = requirements.filter(function (item) {
      const label = cleanText_(item && item.label, 180).toLowerCase();
      return /date|time|duration|event|hire|delivery|collection|period|tarehe|muda|kipindi|kukodish/.test(label);
    }).map(function (item) {
      const label = cleanText_(item && item.label, 180);
      const value = cleanText_(item && item.value, 700);
      return label && value ? label + ': ' + value : '';
    }).filter(Boolean);

    lock.waitLock(10000);
    const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
    if (!spreadsheetId) throw new Error('Run setupOrderRegister() once from the bound Sheet first.');
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = getOrCreateRequestsSheet_(spreadsheet);

    const cache = CacheService.getScriptCache();
    const duplicateKey = 'recent_' + digestKey_(phone + '|' + whatsappMessage);
    const previousId = cache.get(duplicateKey);
    if (previousId) {
      return jsonOutput_({ ok: true, duplicate: true, requestId: previousId });
    }

    const now = new Date();
    const timezone = spreadsheet.getSpreadsheetTimeZone() || 'Africa/Dar_es_Salaam';
    const requestId = 'BM-' + Utilities.formatDate(now, timezone, 'yyyyMMdd') +
      '-' + Utilities.getUuid().slice(0, 6).toUpperCase();

    const row = [
      requestId,
      Utilities.formatDate(now, timezone, 'yyyy-MM-dd HH:mm:ss'),
      'New — verify WhatsApp',
      cleanText_(data.whatsappHandoff, 180) || 'Prepared — send not verified',
      sheetCell_(name, 120),
      sheetCell_(phone, 50),
      sheetCell_(email, 180),
      sheetCell_(businesses.join(', '), 1000),
      sheetCell_(serviceText, 3000),
      sheetCell_(requirementLines.join('\n'), 6000),
      sheetCell_(timingLines.join('\n'), 2500),
      sheetCell_(location, 300),
      sheetCell_(data.additionalNotes, 2500),
      sheetCell_(whatsappMessage, 12000),
      sheetCell_(data.language, 10),
      'BM Group website'
    ];

    sheet.appendRow(row);
    cache.put(duplicateKey, requestId, 60);
    return jsonOutput_({ ok: true, requestId: requestId });
  } catch (error) {
    console.error(error && error.stack ? error.stack : error);
    return jsonOutput_({ ok: false, error: 'The request could not be recorded.' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function getOrCreateRequestsSheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(REQUESTS_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(REQUESTS_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, REQUEST_HEADERS.length).setValues([REQUEST_HEADERS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function cleanText_(value, maxLength) {
  return String(value == null ? '' : value)
    .replace(/\u0000/g, '')
    .replace(/\r\n?/g, '\n')
    .slice(0, maxLength)
    .trim();
}

/** Prevent user-entered text from being interpreted as a spreadsheet formula. */
function sheetCell_(value, maxLength) {
  const text = cleanText_(value, maxLength);
  return /^[\s]*[=+\-@]/.test(text) ? "'" + text : text;
}

function digestKey_(value) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    value,
    Utilities.Charset.UTF_8
  );
  return bytes.map(function (byte) {
    return ('0' + (byte & 255).toString(16)).slice(-2);
  }).join('').slice(0, 40);
}

function jsonOutput_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
