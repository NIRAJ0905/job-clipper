# Week 2 Internship — Prompts

This file records the build prompts for the projects completed and the next Section C project.

**Projects covered**
- Section A — Project 5: Scribbly Notes (completed)
- Section B — Project 7: Bill Book (completed)
- Section C — Project 13: Style Spy (completed)
- Section C — Project 10: Job Clipper (current project)

> Note: The prompts below are clean, reusable project prompts prepared to document the work. They are not claimed to be exact transcripts of earlier AI chats. Keep adding each new prompt in order as you improve the projects.

---

## 1. Scribbly Notes — Section A, Project 5

### Prompt 1 — Plan the app
Build an offline-first web app called **Scribbly Notes**. It should turn typed notes into attractive notebook pages that look handwritten. Before coding, inspect the project folder, propose a simple architecture, and ask questions only if something essential is missing. Keep the app beginner-friendly and explain the files you create.

### Prompt 2 — Main editor and live preview
Create a clean interface with a text area for entering notes and a live notebook-page preview. The preview should update as the user types. Use readable lined, grid, and plain paper styles. Make the layout responsive.

### Prompt 3 — Handwriting appearance
Add at least three handwriting styles, selectable ink colours, and paper styles. Add subtle natural variation to word position, size, and angle so the output feels like a notebook, but keep it legible. Bundle font files locally where licensing permits so the app works offline.

### Prompt 4 — Multiple pages and export
Make long notes flow onto multiple pages without cutting a line in half. Add export to image and PDF, plus a print-friendly layout. Test a long, three-page note and fix page breaks.

### Prompt 5 — Test and polish
Test empty input, long notes, special characters, page breaks, font loading, image export, PDF export, and offline use. Fix errors before adding decoration. Do not describe a feature as complete unless it works.

---

## 2. Bill Book — Section B, Project 7

### Prompt 1 — Plan the billing app
Build an offline-first billing app for a small shop. It needs a shop profile, item list with prices, bill creation, quantity, discount, tax, bill history, and daily sales total. Use sample shop data during development. Explain the architecture before coding.

### Prompt 2 — Shop profile and products
Create screens to edit the shop name and details, add/edit/delete products, and set each product's price. Make product selection quick when creating a bill. Persist data locally so it remains available after closing the app.

### Prompt 3 — Bill calculation
Create a bill with multiple line items and quantities. Calculate subtotal, discount, tax, and final total accurately. Validate quantities and prices. Show the calculation clearly and test at least five bills against hand calculations.

### Prompt 4 — UPI QR and sharing
Generate a UPI payment QR for the exact bill total using the shop owner's configured UPI ID. Do not invent a UPI ID or claim a payment was made. Add a way to share or download the bill as an image. Test that a QR scanner displays the correct payee and amount.

### Prompt 5 — History and daily sales
Save completed bills with unique bill numbers, date/time, items, and totals. Show bill history and a daily sales total. Add search or filtering if practical. Ensure old bills remain available offline.

### Prompt 6 — Final testing
Test quantity changes, discounts, tax, rounding, empty carts, repeated products, bill history, QR amount, image sharing, and offline mode. Fix calculation errors before visual polish.

---

## 3. Style Spy — Section C, Project 13

### Prompt 1 — Plan the Chrome extension
Build a Chrome Manifest V3 extension called **Style Spy**. When the user clicks the extension on a website, inspect visible page elements and collect the main colours and typography. Keep processing local in the browser. Explain the permissions and file structure before coding.

### Prompt 2 — Extract colours
Read computed styles from visible elements. Collect background colours, text colours, and border colours; count their frequency and show the most-used colours first. Ignore transparent values and avoid counting invisible elements. Display colour swatches and HEX values.

### Prompt 3 — Extract typography
Collect font families, font sizes, font weights, and line heights from visible text elements. Group repeated combinations and show useful examples such as heading and body styles.

### Prompt 4 — Copy and save kits
Let the user click a colour or font value to copy it. Allow a design kit to be saved with a user-provided name. Persist saved kits using Chrome local storage so they survive a browser restart.

### Prompt 5 — Export CSS variables
Add a button that exports the selected kit as CSS custom properties, for example `--color-primary` and `--font-body`. Let the user copy the CSS. Test the exported variables on a plain HTML page.

### Prompt 6 — Verify on websites
Test the extension on five different websites. Compare the detected colours and fonts with browser developer tools. Handle pages where styles cannot be read, restricted browser pages, and empty results gracefully.

---

## 4. Job Clipper — Section C, Project 10

### Project brief
Build **Job Clipper**, a Chrome extension that saves a job from a job listing page and tracks every application on one board.

Required features from the Week 2 project brief:
- One-click save of job title, company, page link, and deadline.
- Every field must be editable.
- Four board columns: Saved, Applied, Interview, and Result.
- Drag-and-drop cards between columns.
- A reminder before a deadline.
- Search and CSV export.
- Work on at least three job sites. If automatic detection fails, allow manual entry.

### Prompt 1 — Inspect and plan
I want to build a Chrome extension called **Job Clipper** using Chrome Manifest V3, HTML, CSS, and JavaScript. It must work locally without an account or paid API. First inspect the project folder and explain the proposed files, permissions, and data flow. Do not start by writing the entire app in one huge file. Build and test one feature at a time.

### Prompt 2 — Extension foundation
Create the Manifest V3 extension structure with a toolbar popup and a separate full-page application board. Use `chrome.storage.local` for saved jobs. Request only permissions needed for the features. Include clear setup instructions for loading the unpacked extension in Chrome.

### Prompt 3 — Save the current job
In the popup, add a **Detect details from this page** action and editable fields for job title, company, job URL, and deadline. Add support for common layouts on LinkedIn, Indeed, and Naukri, plus generic fallbacks such as the page title and first heading. Detection must never be treated as guaranteed: if a field is missing, let the user type it manually. Add a **Save job to board** button. Prevent saving a record without a job title and company.

### Prompt 4 — Build the application board
Create a clean, responsive board with four columns: **Saved**, **Applied**, **Interview**, and **Result**. Show each job as a card with title, company, deadline, and link. Add counts for each column and a total count. Load saved jobs from Chrome local storage when the board opens.

### Prompt 5 — Edit, move, and delete jobs
Allow the user to drag and drop job cards between all four columns. Make job title, company, URL, deadline, and notes editable after saving. Add a delete action with a confirmation step. Save every change immediately to local storage and preserve the data after Chrome restarts.

### Prompt 6 — Deadline reminders
Add a reminder for each job with a deadline. Schedule a Chrome notification one day before the deadline, at a sensible local time. Do not schedule reminders for past deadlines. Handle missing deadlines and deleted jobs safely. Explain that Chrome notifications may depend on browser and operating-system notification settings.

### Prompt 7 — Search and CSV export
Add search across job title, company, and notes. Add CSV export containing title, company, URL, deadline, status, notes, and created date. Escape commas, quotes, and newlines correctly so the file opens in spreadsheet software.

### Prompt 8 — UI polish and accessibility
Make the popup and board clean, professional, and easy to use. Use clear labels, visible focus states, readable contrast, helpful empty states, and responsive layouts. Buttons must have descriptive names. Do not add decorative features that make the core workflow harder.

### Prompt 9 — Test the requirements
Test on at least three different job websites. Verify:
1. One-click detection and save work where page structure permits.
2. Manual entry works when detection fails.
3. All saved fields can be edited.
4. Cards can move between all four columns.
5. A deadline reminder appears at the scheduled time.
6. Search returns matching jobs.
7. CSV opens correctly in a spreadsheet.
8. Jobs remain saved after closing and reopening Chrome.

Report any limitation honestly. Do not claim a test passed unless it was actually performed.

### Prompt 10 — Explain and document
Write a README with installation, permissions, usage, testing steps, and known limitations. Explain each important file and the data flow in simple language so I can explain the project to my instructor. Keep this `prompts.md` file in the project root and append future prompts here in order.

---

## Development notes

- Use sample job listings for testing; do not store private personal information in screenshots or demo data.
- The extension stores data locally in the current Chrome profile.
- Job-site HTML changes often, so automatic extraction may need selector updates. Manual entry is the fallback.
- Chrome blocks extensions from reading some internal pages and restricted browser URLs.
- A reminder is a browser notification, not a guaranteed alarm if Chrome/OS notifications are disabled.
