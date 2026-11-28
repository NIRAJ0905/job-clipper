## Job Clipper — Section C, Project 10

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
