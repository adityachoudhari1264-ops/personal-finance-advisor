# 9. Testing and Results

## Checks performed

| Check | Result | Notes |
|---|---|---|
| Original ZIP integrity / extraction | Passed | Four supplied files extracted successfully |
| Claude Artifact HTML parsing | Passed | HTML parser processed the exported page without raising an error |
| JavaScript syntax | Passed | `node --check` completed without syntax errors |
| Export/source comparison | Passed | Embedded CSS/JS match the modular files after trimming whitespace |
| Default budget calculations | Passed in a lightweight DOM harness | ₹23,100 spent, ₹6,900 remaining and 23% savings for the sample data |
| Add expense behavior | Passed in a lightweight DOM harness | Adding ₹500 increased total spending to ₹23,600 |
| Invalid amount validation | Passed in a lightweight DOM harness | Zero is rejected with a validation message |
| Income update / overspending guidance | Passed in a lightweight DOM harness | With income set to ₹20,000 and spending ₹23,600, the warning reports a ₹3,600 deficit |
| Removal / re-render logic | Passed in a lightweight DOM harness | Removing one expense and rendering recalculated the totals |
| Live browser/device test | Not completed | Automated Chromium did not finish in this environment; no live browser test is claimed |
| Mobile/device compatibility | Not independently tested | Responsive CSS rules are present |
| Backend/database/AI integrations | Not present in source | No API server, database or AI API client was supplied |

## Manual tests for the user

1. Open `index.html` in Chrome, Edge or Firefox.
2. Change monthly income and check that totals and category bars update.
3. Add a positive expense and confirm the total increases.
4. Try an amount of zero and confirm the validation message appears.
5. Remove an expense and confirm the totals decrease.
6. Set expenses above income and confirm the overspending warning appears.
7. Resize the browser to a phone-sized window and check the layout.

The manual steps above are additional checks for the user; they are not claimed as already completed.
