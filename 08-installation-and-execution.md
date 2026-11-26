# 8. Installation and Execution Guide

## Requirements

- A modern web browser.
- Optional: Python 3 for the built-in local static server.

No Python packages or Node packages are required.

## Run by opening the file

1. Download or clone the repository.
2. Open the project folder.
3. Double-click `index.html`.
4. Use the income and expense controls in the page.

## Run with a local server

Open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000` in your browser.

On systems where the command is `python3`, use `python3 -m http.server 8000`.

## Configuration

The current static demo has no required environment variables. `.env.example` is included only to make this explicit. Do not add secrets to the repository.
