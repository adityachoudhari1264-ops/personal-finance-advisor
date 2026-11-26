# 5. System Architecture

## Verified architecture

```text
User
  |
  v
index.html  <---->  style.css
  |
  v
script.js (browser-side calculations and DOM updates)
  |
  v
Rendered totals, category bars and guidance
```

All executable application logic runs in the browser. There is no API server or database connection in the supplied source.

## Not implemented / not verified

The page text and architecture illustration mention Flask, SQLAlchemy, SQLite/PostgreSQL and Gemini. However, no Python backend, database schema, API client or server configuration was included in the supplied ZIP. Those items must be treated as proposed or described architecture, not as implemented components.
