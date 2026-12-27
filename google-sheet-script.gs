// Climate Coach Padi.ai: saves what people ask, and the advice they get, in a Google Sheet.
// 1. Run "setup" once. It creates the sheet and prints its link.
// 2. Deploy as a Web app (Execute as: Me, Who has access: Anyone).

function setup() {
  const store = PropertiesService.getScriptProperties();
  let id = store.getProperty("SHEET_ID");
  if (!id) {
    const file = SpreadsheetApp.create("Climate Coach Padi.ai - User testing");
    const sheet = file.getSheets()[0];
    sheet.appendRow(["Time", "Feature", "City", "What they entered", "Advice they got", "Useful?", "ID"]);
    sheet.setFrozenRows(1);
    sheet.getRange("A1:G1").setFontWeight("bold");
    sheet.setColumnWidth(4, 280);
    sheet.setColumnWidth(5, 480);
    id = file.getId();
    store.setProperty("SHEET_ID", id);
  }
  console.log("Your sheet: https://docs.google.com/spreadsheets/d/" + id);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
    const sheet = SpreadsheetApp.openById(id).getSheets()[0];
    if (data.useful) {
      const found = sheet.getRange("G:G").createTextFinder(String(data.id)).matchEntireCell(true).findNext();
      if (found) sheet.getRange(found.getRow(), 6).setValue(data.useful === "Yes" ? "Yes" : "No");
    } else {
      sheet.appendRow([new Date(), clean(data.feature), clean(data.city), clean(data.details), clean(data.advice), "", clean(data.id)]);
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
