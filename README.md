# SauceDemo Advanced Automation Framework

An enterprise-grade UI test automation framework built using **Playwright** and **TypeScript**. This project implements advanced Quality Engineering patterns designed for maximum execution speed, zero test flakiness, and minimal maintenance overhead.

## 🚀 Key Architectural Features

* **Global Authentication State (`Setup Project`):** Bypasses repetitive UI login steps by authenticating once via a dedicated setup phase, caching session tokens globally to shave seconds off every test execution.
* **Dependency Injection Fixtures:** Eliminated the boilerplate `new PageObject(page)` pattern across the test suites. Custom fixtures handle page lifecycles automatically via Playwright's `test.extend` engine.
* **Data-Driven Testing (Matrix Isolation):** Leverages parameterized execution loops to test multiple sorting permutations dynamically through a single configuration block.
* **Algorithmic Test Assertions:** Replaced fragile, hardcoded UI assertions with real-time mathematical validation using non-destructive array cloning and custom sorting algorithms.

---

## 📂 Project Structure

```text
├── page_object/               # Structural representation of UI views
│   ├── checkout.ts
│   ├── gridwall.ts
│   └── login_page.ts
├── tests/
│   ├── fixtures/
│   │   └── baseTests.ts       # Custom dependency injection factory
│   ├── auth.setup.ts          # Global session state initializer
│   └── user_journeys.spec.ts  # Clean, business-focused test suites
├── playwright.config.ts       # Multi-browser profiles & environment controls
└── .env                       # Encrypted/local runtime credentials