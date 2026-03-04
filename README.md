# 🎭 Playwright Automation Framework (TypeScript)

End-to-end test automation framework built using Playwright with TypeScript MCP.

---

## 🚀 Tech Stack

* Playwright
* TypeScript
* Node.js
* Page Object Model (POM)
* MCP

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/project-name.git
cd project-name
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

## ▶️ Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run specific test file:

```bash
npx playwright test tests/example.spec.ts
```

Run in UI mode:

```bash
npx playwright test --ui
```

---

## 📊 View Test Report

After execution:

```bash
npx playwright show-report
```

---

## 📁 Project Structure

```
project-name/
│── tests/
│   ├── example.spec.ts
│── pages/
│   ├── LoginPage.ts
│── utils/
│── playwright.config.ts
│── package.json
│── tsconfig.json
│── README.md
```

---

## ⚙️ Configuration

Main configuration file:

```
playwright.config.ts
```

You can configure:

* Base URL
* Browsers (Chromium, Firefox, WebKit)
* Parallel execution
* Retry logic
* Reporters

---

## 🧪 Features

* Cross-browser testing
* Parallel test execution
* HTML reporting
* Screenshot on failure
* Video recording
* Page Object Model structure

---

## 🛠️ Scripts (Optional)

Add these to `package.json`:

```json
"scripts": {
  "test": "playwright test",
  "test:headed": "playwright test --headed",
  "test:ui": "playwright test --ui",
  "report": "playwright show-report"
}
```

Then run:

```bash
npm run test
```



