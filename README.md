# Payout — Shift & Overtime Payroll Calculator

Lightweight browser-based payroll calculator for shift-based teams, built with semantic HTML, CSS, and modular vanilla JavaScript.

## Features

- **Shift Duration Calculation**: Computes multi-day login/logout intervals and rounds total shift hours to the nearest `0.5` hour.
- **Overtime Rules**: Applies the base shift tier for up to 14 hours (`FIXED_HOURS = 14`) and automatically calculates overtime at `₹100/hr` (`EXTENDED_RATE = 100`) for hours beyond 14.
- **Inline Row Editing & Removal**: Edit employee shift dates, worked hours, or customized final payouts directly inside the payroll table, or remove entries with live recalculation.
- **Per-Employee Subtotals & Grand Total**: Aggregates payments across multiple shifts per employee automatically.
- **Accessible Validation**: Non-blocking inline `role="alert"` status banner replaces native `alert()` popups, and calendar dates (`YYYY-MM-DD`) format without UTC offset day shifts.

## Project Structure

```text
├── .github/workflows/ci.yml   # GitHub Actions syntax + Node test runner workflow
├── tests/
│   └── payroll-core.test.js   # Unit tests using Node's built-in test runner
├── index.html                 # Application markup, payroll form, and summary tables
├── payroll-core.js            # Shared UMD pure calculation and date-formatting module
├── script.js                  # DOM event handling, inline row editing, and table aggregation
└── styles.css                 # Responsive styling and accessible status banner
```

## Local Development

No build step or external npm runtime packages are required. Open `index.html` directly in a browser or serve locally:

```bash
python -m http.server 8080
```

## Running Tests & Checks

Requires **Node.js 20+** (uses the built-in `node:test` runner):

```bash
node --check payroll-core.js
node --check script.js
node --test tests/payroll-core.test.js
```
