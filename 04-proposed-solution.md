# 4. Proposed Solution

The current solution is a static web page with a small client-side budgeting engine.

1. The user enters monthly income.
2. The user chooses an expense category and enters an amount.
3. JavaScript updates the in-memory expense list.
4. The page recalculates spending, remaining balance and savings rate.
5. Category totals are compared with fixed percentages of monthly income.
6. A short tip is displayed based on the calculated result.

The initial expenses and category limits are defined in `script.js`. The current version does not save user data after the page is closed or refreshed.
