# Mailing list → Google Sheet setup

Submissions from the footer “Join the mailing list” form are sent to a **Google Apps Script** web app that appends each email to this sheet:

**[Ramon mailing list](https://docs.google.com/spreadsheets/d/1sZnO_bLKOAtkzX5og0fXkpjhKAhYOL6AtPRrfpsBQPQ/edit?usp=sharing)**

The script writes to the **first sheet** in that workbook: **Email** (column A) and **Date** (column B).

---

## What you need to do

### 1. Add headers to the sheet (if not already there)

1. Open [Ramon mailing list](https://docs.google.com/spreadsheets/d/1sZnO_bLKOAtkzX5og0fXkpjhKAhYOL6AtPRrfpsBQPQ/edit?usp=sharing).
2. In row 1 set: **A1** = `Email`, **B1** = `Date`.

### 2. Add the Apps Script

1. In that same Google Sheet, go to **Extensions → Apps Script**.
2. Delete any code in the editor and paste this (it’s already set to use your sheet ID):

```javascript
var SHEET_ID = '1sZnO_bLKOAtkzX5og0fXkpjhKAhYOL6AtPRrfpsBQPQ';

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    var email = (e.parameter.email || '').toString().trim();
    if (!email) {
      return response(400, { error: 'Missing email' });
    }
    sheet.appendRow([email, new Date()]);
    return response(200, { ok: true });
  } catch (err) {
    return response(500, { error: String(err.message) });
  }
}

function response(code, obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Save the project (e.g. name it **Mailing list**).

### 3. Deploy as web app

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to “Select type” and choose **Web app**.
3. Set:
   - **Description**: e.g. “Mailing list endpoint”
   - **Execute as**: **Me** (your Google account)
   - **Who has access**: **Anyone**
4. Click **Deploy**, complete the authorization when prompted, then **copy the Web app URL** (e.g. `https://script.google.com/macros/s/AKfycbz.../exec`).

### 4. Add the URL to the site

1. In the Ramon project root, create a file named **`.env`** (if it doesn’t exist).
2. Add this line, using the URL you copied:

   ```env
   VITE_MAILING_LIST_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ACTUAL_ID/exec
   ```

3. Restart the dev server (`npm run dev`) so the new variable is picked up.

For **production** (e.g. Netlify), add the same variable **VITE_MAILING_LIST_SCRIPT_URL** in your host’s environment settings.

---

## Summary

| What            | Where |
|-----------------|--------|
| **Emails stored** | [Ramon mailing list](https://docs.google.com/spreadsheets/d/1sZnO_bLKOAtkzX5og0fXkpjhKAhYOL6AtPRrfpsBQPQ/edit?usp=sharing) (first sheet, A = Email, B = Date). |
| **Script URL**   | In `.env` as `VITE_MAILING_LIST_SCRIPT_URL` (and in production env). |
| **Script code**  | Extensions → Apps Script in that sheet; paste the code above and deploy as web app. |

If `VITE_MAILING_LIST_SCRIPT_URL` is not set, the footer form still appears but submissions are not sent anywhere.
