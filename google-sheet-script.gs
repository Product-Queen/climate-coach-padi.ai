// Climate Coach Padi.ai: saves what people ask, and the advice they get, in a Google Sheet.
// First time: run "setup" once, then deploy as a Web app (Execute as: Me, Who has access: Anyone).
// Updating: paste this over the old script, save, then Deploy > Manage deployments > edit > New version > Deploy.

const HEADERS = ["Time", "Feature", "City", "What they entered", "Advice they got", "Useful?", "ID",
  "Comment", "First time?", "Tester ID", "Did it?", "After photo added?"];

// Answers that can be added later to a row, and the column each one goes in.
const COLUMNS = { useful: 6, comment: 8, didIt: 11, afterPhoto: 12 };

function setup() {
  const store = PropertiesService.getScriptProperties();
  let id = store.getProperty("SHEET_ID");
  if (!id) {
    const file = SpreadsheetApp.create("Climate Coach Padi.ai - User testing");
    const sheet = file.getSheets()[0];
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(4, 280);
    sheet.setColumnWidth(5, 480);
    id = file.getId();
    store.setProperty("SHEET_ID", id);
  }
  addHeaders(SpreadsheetApp.openById(id).getSheets()[0]);
  console.log("Your sheet: https://docs.google.com/spreadsheets/d/" + id);
}

// Adds the new column names once. Rows you already have are not touched.
function addHeaders(sheet) {
  if (sheet.getRange(1, HEADERS.length).getValue() === HEADERS[HEADERS.length - 1]) return;
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold");
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents.replace(/^update:/, ""));
    const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
    const sheet = SpreadsheetApp.openById(id).getSheets()[0];
    addHeaders(sheet);
    const changes = Object.keys(COLUMNS).filter((name) => data[name]);
    if (changes.length) {
      // Same advice, same row: find it by its ID and never add a second one.
      const found = sheet.getRange("G:G").createTextFinder(String(data.id)).matchEntireCell(true).findNext();
      if (!found) throw new Error("No row has this ID.");
      changes.forEach((name) => sheet.getRange(found.getRow(), COLUMNS[name]).setValue(clean(data[name])));
    } else {
      sheet.appendRow([new Date(), clean(data.feature), clean(data.city), clean(data.details), clean(data.advice), "",
        clean(data.id), "", clean(data.firstTime), clean(data.tester), "", ""]);
    }
    return ContentService.createTextOutput("saved");
  } finally {
    lock.releaseLock();
  }
}

// Stops typed text from being treated as a spreadsheet formula.
function clean(value) {
  const text = String(value || "").slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
