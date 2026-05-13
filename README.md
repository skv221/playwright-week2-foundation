# 📘 Playwright with TypeScript Practice – Week 2

## 🎯 Objective

Build a strong foundation in Playwright automation using TypeScript by focusing on:

- Playwright setup & execution
- Locator strategies
- Assertions & validations
- Form automation
- Real UI interaction handling

---

# 📁 Project Structure

```text
Week 2/
├── tests/
│   ├── assertion.spec.ts
│   ├── codegen.spec.ts
│   ├── formfillup.spec.ts
│   ├── helloWorld.spec.ts
│   ├── locator.spec.ts
│   └── login.spec.ts
│
├── playwright-report/
├── test-results/
├── node_modules/
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

---

# ▶️ How to Run

## 1. Install dependencies

```bash
npm install
```

---

## 2. Run all tests

```bash
npx playwright test
```

---

## 3. Run tests in headed mode

```bash
npx playwright test --headed
```

---

## 4. Run a single test file

```bash
npx playwright test tests/login.spec.ts
```

---

## 5. Open Playwright UI mode

```bash
npx playwright test --ui
```

---

# 🧪 Tasks Implemented

## 🧱 Task 1: Playwright Setup

✅ Installed Playwright with TypeScript

✅ Initialized Playwright project

✅ Ran default example tests successfully

### Verified:
- Browser launch
- Test execution
- Test reports

---

## 🔹 Task 2: Project Structure & Execution

Explored:
- `tests` folder
- `playwright.config.ts`
- Playwright test runner behavior

Practiced:
- Headed execution
- Headless execution
- Running single test files

---

## 🔹 Task 3: Login Flow Automation

Built automation for public demo login pages.

### Automated:
- Opening page
- Entering username
- Entering password
- Clicking login
- Validating login result

---

## 🔹 Task 4: Locator Mastery

Practiced Playwright locator strategies using:

- `getByRole`
- `getByText`
- `getByLabel`
- `getByPlaceholder`

### Focus Areas:
- Stable locator handling
- Accessibility-based selectors
- Avoiding XPath usage

---

## 🔹 Task 5: Playwright Codegen

Explored Playwright code generation tool.

### Practiced:
- Recording flows
- Understanding generated locators
- Rewriting generated scripts manually
- Improving locator quality

---

## 🔹 Task 6: Assertions & Validation

Added validations using Playwright `expect`.

### Assertions Covered:
- Page title validation
- URL validation
- Element visibility
- Error message validation

---

## 🔹 Task 7: Form Submission Automation

Automated form filling and submission scenarios.

### Covered:
- Multiple field handling
- Radio button interaction
- Form submission
- Success message validation

---

# 🧠 Key Learnings

- Good automation depends on strong locator strategies
- Assertions are essential for reliable testing
- Accessibility-based locators improve test stability
- Playwright auto-waiting reduces flaky tests
- Debugging locator issues is a critical automation skill
- Codegen is useful, but manual refinement matters

---

# 🚀 Next Step

Move toward:
- Advanced Playwright concepts
- API automation
- Fixtures & reusable utilities
- Page Object Model (POM)
- Real-world automation framework design