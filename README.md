# Personal Finance Advisor Bot

**NASSCOM AI Specialist – BFSI | Cohort 4**

This project package preserves the supplied browser demo and the HTML export from the Claude Artifact. The export is saved unchanged at `source/claude-artifact-export.html`. The runnable project is split into `index.html`, `style.css` and `script.js` so the files are easier to read and maintain.

## Important implementation status

The verified executable application is a **static, browser-only finance budgeting demo**. It uses HTML, CSS and vanilla JavaScript. The page describes a larger possible system using Flask, SQLAlchemy, SQLite/PostgreSQL and Gemini, but the supplied executable code does **not** implement those components. Do not describe login, a database, a backend or live AI advice as completed features.

## Live project links

- Original Claude Artifact: https://claude.ai/artifact/XUvx27jFTWgbNqVctsWXG6
- NASSCOM demo submission: https://drive.google.com/file/d/1YGjnxctcHFTQ_3lawWTQOVY1F8WSG2SZ/view?usp=sharing
- GitHub repository: https://github.com/adityachoudhari1264-ops/personal-finance-advisor

## Features implemented

- Enter monthly income in Indian rupees.
- Add and remove expenses.
- Choose from Rent, Food, Transport, Entertainment, Utilities, Shopping and Other.
- Calculate total spending, remaining balance and savings percentage.
- Compare category spending against fixed percentage limits.
- Show overspending warnings and simple savings guidance.
- Display a responsive page with light/dark color styling based on the device preference.

Sample expenses are preloaded in JavaScript. Data is held in page memory and is not saved after refresh or closing the page.

## Project structure

```text
personal-finance-advisor/
├── index.html
├── style.css
├── script.js
├── README.md
├── requirements.txt
├── .env.example
├── .gitignore
├── source/
│   └── claude-artifact-export.html   # Original HTML export, preserved unchanged
└── docs/
    ├── 01-project-overview.md
    ├── 02-problem-statement.md
    ├── 03-project-objectives.md
    ├── 04-proposed-solution.md
    ├── 05-system-architecture.md
    ├── 06-technology-stack.md
    ├── 07-features-and-functionalities.md
    ├── 08-installation-and-execution.md
    ├── 09-testing-and-results.md
    ├── 10-interface-documentation.md
    ├── 11-conclusion-and-future-scope.md
    ├── 12-claude-artifact-export-review.md
    └── verification-status.md
```

## Run locally

**Option 1 — open directly:** Double-click `index.html` and use the demo in a modern browser.

**Option 2 — local server:** Open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000. No package installation or API key is required for this frontend demo.

## Before submitting to NASSCOM

The spreadsheet previously supplied for review shows the certificate as **Not Issued**, with the pending comment `Missing Code Files & Documents`. This ZIP provides the reviewed frontend source and documentation, but it does not prove that NASSCOM has accepted the material or issued a certificate. Confirm the required submission format with the platform and add genuine screenshots or any separately existing backend files if required.

## Security and data handling

- No credentials or API keys are required by the current demo.
- Income and expense entries stay in browser memory; there is no server storage.
- Do not add passwords, tokens or private credentials to GitHub.
