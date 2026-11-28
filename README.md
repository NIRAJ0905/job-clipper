# Job Clipper

A local-first Chrome Manifest V3 extension for saving job listings and tracking applications.

## Features
- Detects job title, company, URL, and some deadline text from the current page.
- Supports site-specific selectors for LinkedIn, Indeed, and Naukri, with generic fallbacks.
- Lets you review and edit detected details before saving.
- Stores jobs in `chrome.storage.local`.
- Full-page board with Saved, Applied, Interview, and Result columns.
- Drag-and-drop status changes, edit, delete, and search.
- CSV export.
- Schedules a Chrome notification one day before a future deadline.
- Includes `prompts.md` with prompts for the completed Week 2 projects and Job Clipper.

## Install in Chrome
1. Download and unzip the project folder.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the unzipped `job-clipper` folder.
6. Open a job listing page and click the Job Clipper extension icon.
7. Select **Detect details from this page**, review the fields, and save the job.
8. Select **Open application board** to manage your applications.

## Important notes
- This is a starter implementation. Job sites change their HTML frequently, so automatic extraction may not find every field on every page. The form is editable and manual entry is supported.
- Test on three sites and adjust selectors if necessary.
- Chrome does not allow extensions to inspect every page (for example, Chrome Web Store and internal `chrome://` pages).
- Notifications depend on Chrome and operating-system notification settings.
- Data is stored locally in the current Chrome profile. Removing the extension may remove its local data; export CSV backups regularly.
- No real application is submitted by this extension.

## Project files
- `manifest.json` — extension configuration and permissions.
- `popup.html`, `popup.css`, `popup.js` — detect, review, and save the current job.
- `dashboard.html`, `dashboard.css`, `dashboard.js` — application board, search, editing, drag-and-drop, and CSV export.
- `background.js` — deadline notification handling.
- `prompts.md` — build prompts and project documentation.
