function doPost(e) {
  try {
    var requestData = JSON.parse(e.postData.contents);

    var spreadsheetUrl = requestData.spreadsheetUrl;
    var sheetName = requestData.sheetName;
    var recordId = requestData.ID;      
    var headers = requestData.Headers;
    var data = requestData.Data;

    var spreadsheetId = extractSpreadsheetId(spreadsheetUrl);

    if (!spreadsheetId) {
      return createResponse("Invalid spreadsheet URL.", true);
    }

    var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    var sheet = spreadsheet.getSheetByName(sheetName);

    if (!sheet) {
      return createResponse(
        `Sheet '${sheetName}' not found.`,
        true
      );
    }

    var lastRow = sheet.getLastRow();

    if (lastRow < 2) {
      return createResponse(
        "No data found to update.",
        true
      );
    }

    // Get all IDs from column A
    var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();

    var rowToUpdate = -1;

    for (var i = 0; i < ids.length; i++) {
      if (ids[i][0] == recordId) {
        rowToUpdate = i + 2; // Account for header row
        break;
      }
    }

    if (rowToUpdate === -1) {
      return createResponse(
        `Record with ID '${recordId}' not found.`,
        true
      );
    }

    // Update row (ID + Data)
    var updatedRow = [recordId].concat(data);

    sheet.getRange(rowToUpdate, 1, 1, updatedRow.length)
         .setValues([updatedRow]);

    return ContentService.createTextOutput(
      JSON.stringify({
        message: "Record updated successfully.",
        uniqueId: recordId,
        spreadsheetUrl: spreadsheet.getUrl(),
        spreadsheetId: spreadsheet.getId(),
        sheetId: sheet.getSheetId(),
        error: false
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return createResponse(err.toString(), true);
  }
}

function createResponse(message, isError) {
  return ContentService.createTextOutput(
    JSON.stringify({
      message: message,
      error: isError
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function generateUniqueId() {
  return Utilities.getUuid();
}

function extractSpreadsheetId(url) {
  var matches = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)\//);
  return matches ? matches[1] : null;
}