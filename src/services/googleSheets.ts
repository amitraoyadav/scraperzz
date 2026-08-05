function doGet() {
  return ContentService
    .createTextOutput("Google Apps Script Running")
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {

    const sheet = SpreadsheetApp
      .getActiveSpreadsheet()
      .getSheetByName("Sheet1");

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || "",
      data.city || "",
      data.vehicle || "",
      data.vehicleCategory || "",
      data.address || "",
      data.regNumber || "",
      data.pickupDate || "",
      data.timeSlot || "",
      data.offeredPrice || "",
      data.message || "",
      data.formType || "",
      data.submittedAt || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: "Lead Saved Successfully"
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {

    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: err.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);

  }
}
