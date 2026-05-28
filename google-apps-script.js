/**
 * HHMATRICS - Google Sheets Lead Capture Integration Script
 * =========================================================
 * 
 * This Apps Script handles POST requests sent from your Next.js application,
 * automatically appends leads into a Google Sheet spreadsheet, and returns
 * a secure JSON response.
 * 
 * SETUP INSTRUCTIONS:
 * -------------------
 * 1. Open Google Sheets (https://sheets.google.com) and create a brand new Spreadsheet.
 * 2. Rename the active sheet tab to "Leads" (or keep it as "Sheet1" and modify sheetName below).
 * 3. Add the following header row in Row 1:
 *    A1: "Timestamp"
 *    B1: "Full Name"
 *    C1: "Company Name"
 *    D1: "Email Address"
 *    E1: "Phone Number"
 *    F1: "Interested Service"
 *    G1: "Budget Range"
 *    H1: "Project Details"
 * 
 * 4. In the top menu, click on "Extensions" -> "Apps Script".
 * 5. Delete any code inside Code.gs, paste this entire file's code into it.
 * 6. Click the Disk Icon (Save project).
 * 7. Click on the "Deploy" blue button in the top right -> "New deployment".
 * 8. Click the Gear Icon (Select type) -> Select "Web app".
 * 9. Configure the deployment settings:
 *    - Description: "HHMATRICS Lead Forwarder v1"
 *    - Execute as: "Me (your-email@gmail.com)"
 *    - Who has access: "Anyone"  <-- IMPORTANT: This must be "Anyone" so Next.js can POST to it securely.
 * 10. Click "Deploy". Authorize any Google permission scopes if prompted.
 * 11. Copy the generated "Web App URL" (it starts with: https://script.google.com/macros/s/...).
 * 12. Paste this URL into your Next.js project's .env file as:
 *     NEXT_PUBLIC_GOOGLE_SCRIPT_URL=your_web_app_url_here
 */

// Name of the sheet tab inside your spreadsheet
var SHEET_NAME = "Leads";

function doPost(e) {
  try {
    // 1. Open active spreadsheet and sheet
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName(SHEET_NAME) || doc.getSheets()[0];
    
    // 2. Parse the incoming JSON payload
    var data = JSON.parse(e.postData.contents);
    
    // 3. Extract inputs securely
    var timestamp = new Date();
    var fullName = data.fullName || "";
    var companyName = data.companyName || "";
    var email = data.email || "";
    var phone = data.phone || "";
    var service = data.service || "";
    var budget = data.budget || "";
    var details = data.details || "";
    
    // 4. Append row at the bottom of the sheet
    sheet.appendRow([
      timestamp,
      fullName,
      companyName,
      email,
      phone,
      service,
      budget,
      details
    ]);
    
    // 5. Build and return standard success CORS-friendly JSON
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Lead recorded in Google Sheets successfully",
      timestamp: timestamp.toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*"); // Allow Next.js server/client fetches

  } catch (error) {
    console.error("Apps Script doPost error:", error);
    
    // Return standard error payload
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: "Server script execution failed",
      details: error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*");
  }
}

// Support preflight OPTIONS requests for CORS (Optional backup)
function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeader("Access-Control-Allow-Origin", "*")
    .setHeader("Access-Control-Allow-Methods", "POST, OPTIONS")
    .setHeader("Access-Control-Allow-Headers", "Content-Type");
}
