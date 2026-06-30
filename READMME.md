# Clinicea Appointment Module Automation Suite

## Overview

This project contains Playwright automation test cases for the Clinicea Appointment Module.

The suite covers:

- Appointment Scheduling
- Same Day Rescheduling
- Different Day Rescheduling
- Physician & Resource Configuration
- Appointment Booking with Resource
- Doctor Appointment Booking
- Tentative Appointment Booking
- Appointment Editing
- Appointment Cancellation
- Appointment Deletion
- Appointment History Verification
- Appointment Printing
- Patient Registration & Appointment Booking
- Billing from Calendar
- Patient Feedback
- Recurring Appointment Scheduling
- Patient Registration
- Appointment Search

---

## Tech Stack

- Node.js
- Playwright
- JavaScript (ES Modules)
- Dotenv

---

## Project Structure

```text
clincea_links/
│
├── tests/
│   ├── appointments_1_1_schedule_appointment.spec.js
│   ├── appointments_1_2_reschedule_same_day.spec.js
│   ├── appointments_1_3_reschedule_different_day.spec.js
│   ├── appointments_1_4_configure_physician_resource.spec.js
│   ├── appointments_1_5_book_appointment_with_resource.spec.js
│   ├── appointments_1_6_book_doctor_appointment.spec.js
│   ├── appointments_1_7_book_tentative_appointment.spec.js
│   ├── appointments_1_8_edit_appointment.spec.js
│   ├── appointments_1_9_cancel_appointment.spec.js
│   ├── appointments_1_10_delete_appointment.spec.js
│   ├── appointments_1_11_check_appointment_history.spec.js
│   ├── appointments_1_12_print_appointments.spec.js
│   ├── appointments_1_13_register_patient_and_book.spec.js
│   ├── appointments_1_14_bill_from_calendar.spec.js
│   ├── appointments_1_15_patient_feedback.spec.js
│   ├── appointments_1_16_schedule_recurring_appointment.spec.js
│   ├── appointments_1_17_register_patient.spec.js
│   ├── appointments_1_18_search_appointment.spec.js
│   └── drag.spec.js
│
├── utils/
│   ├── login.js
│   ├── logout.js
│   └── testhelper.js
│
├── artifacts/
├── playwright-report/
├── test-results/
├── .env
├── package.json
└── playwright.config.js
```

---

## Prerequisites

The following software must be installed before running the automation suite.

### Node.js

Verify installation:

```bash
node -v
npm -v
```

### Playwright Browsers

Install Playwright browsers:

```bash
npx playwright install
```

---

## Project Setup

Clone project:

```bash
git clone <repository-url>
cd clincea_links
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Environment Configuration

Create a `.env` file in project root.

Example:

```env
BASE_URL=https://<application-url>

USERNAME=teststaff@carecure

PASSWORD=Test1234**
```

---

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run All Tests (Headed Mode)

```bash
npx playwright test --headed --workers=1
```

### Run Single Test File

Example:

```bash
npx playwright test tests/appointments_1_1_schedule_appointment.spec.js --headed
```

```bash
npx playwright test tests/appointments_1_8_edit_appointment.spec.js --headed
```

```bash
npx playwright test tests/appointments_1_14_bill_from_calendar.spec.js --headed
```

---

## Run Specific Test by Name

```bash
npx playwright test -g "Create and Delete Appointment"
```

Example:

```bash
npx playwright test -g "Book Doctor Appointment"
```

---

## Generate Playwright Code Using Codegen

Open recorder:

```bash
npx playwright codegen
```

Record against application URL:

```bash
npx playwright codegen https://<application-url>
```

Record inside Chromium:

```bash
npx playwright codegen --browser=chromium https://<application-url>
```

Save generated script:

```bash
npx playwright codegen -o test.spec.js https://<application-url>
```

---

## View HTML Report

After execution:

```bash
npx playwright show-report artifacts/playwright-report
```

or

```bash
npx playwright show-report
```

---

## View Trace

Example:

```bash
npx playwright show-trace trace.zip
```

---

## Common Commands

Install Dependencies:

```bash
npm install
```

Install Playwright:

```bash
npx playwright install
```

Run All Tests:

```bash
npx playwright test
```

Run Headed:

```bash
npx playwright test --headed
```

Run Single File:

```bash
npx playwright test tests/<file-name>.spec.js --headed
```

Open Report:

```bash
npx playwright show-report
```

Generate Code:

```bash
npx playwright codegen
```

---

## Notes

- Login functionality is centralized in `utils/login.js`
- Logout functionality is centralized in `utils/logout.js`
- Test execution reports are generated inside `playwright-report`
- Screenshots, videos and traces are stored inside `artifacts`
- Some tests rely on existing patient and appointment data
- Dynamic locators are preferred over hardcoded DOM positions wherever possible

---

## Author

Clinicea Appointment Module Automation Testing

Playwright + JavaScript