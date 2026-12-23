function doPost(e) {

  try {

    const FOLDER_ID ="1d-6j2eR4cMWBteHQcT0DrtXefQMvWHP_";

    const SPREADSHEET_ID ="1uvbNzEF6pDunPuhgYIY2Sp8J-SLDbBEtMm0NLm63g98";

    const SHEET_NAME ="UPLOADS";

    const data =JSON.parse(e.postData.contents);

    const blob =Utilities.newBlob(
      Utilities.base64Decode(data.file),
      data.mimeType,
      data.fileName
    );

    const folder =DriveApp.getFolderById(FOLDER_ID);

    const file =folder.createFile(blob);

    const fileId =file.getId();

    const fileUrl =file.getUrl();

    const spreadsheet =SpreadsheetApp.openById(SPREADSHEET_ID);

    let sheet =spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {

      sheet =spreadsheet.insertSheet(SHEET_NAME);

      sheet.appendRow([
        "UPLOADID",
        "FILEID",
        "FILENAME",
        "FILEURL",
        "DATE"
      ]);

    }

    sheet.appendRow([
      data.id,
      fileId,
      data.fileName,
      fileUrl,
      new Date()
    ]);

    return ContentService
      .createTextOutput(
        JSON.stringify({
          success: true,
          uploadId: data.id,
          fileId: fileId,
          fileUrl: fileUrl
        })
      )
      .setMimeType(
        ContentService.MimeType.JSON
      );

  } catch (error) {

    return ContentService
      .createTextOutput(
        JSON.stringify({
          success: false,
          error: error.toString()
        })
      )
      .setMimeType(
        ContentService.MimeType.JSON
      );

  }

}