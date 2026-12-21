# 🎭 Playwright JS/TS Automation Testing from Scratch & Framework

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

Practice repository containing hands-on exercises, test suites, and automation examples developed while completing the Udemy course **Playwright JS/TS Automation Testing from Scratch & Framework**.

---

## 📚 Course Syllabus & Topics Covered

This repository tracks practical implementations and concepts from the course curriculum:

- **JavaScript & TypeScript Fundamentals:** Core language concepts applied to test automation.
- **Web UI Automation on Live Applications:** Core Playwright methods, semantic locators (`getByRole`, `getByLabel`, `getByText`), CSS/XPath selectors, assertions, alerts, iframes, and multi-window/tab handling.
- **Smart Hybrid Automation (UI + API):** Making direct REST API calls (`APIRequestContext`) to generate tokens/orders and reusing session state (`storageState`) inside UI tests.
- **Network Interception:** Intercepting and mocking HTTP requests and responses with Playwright.
- **Custom Fixtures:** Reusable setup and authentication logic built with `test.extend`.
- **Debugging & Productivity Tools:** Working with Playwright Inspector, Trace Viewer, and Codegen (Record & Playback).
- **AI-Assisted Testing:** Exploring Playwright AI Agents, MCP Servers, and GitHub Copilot in VS Code.
- **Additional Frameworks & Execution Modes:** Building Cucumber BDD and Mocha frameworks with Playwright, visual testing, mobile device emulation, and CI/CD execution.

---

## 📁 Project Structure

```text
Playwright-JS-TS-Automation-Testing-from-Scratch-Framework/
├── .github/                                   # GitHub Actions CI/CD workflows
├── .playwright-mcp/                           # Playwright MCP server logs and artifacts
├── .vscode/                                   # VS Code workspace and MCP configuration
├── ExcelJSUtil/                               # ExcelJS utilities for data-driven testing
├── PlayWrightAutomaion-TypeScript/            # TypeScript Playwright automation framework
├── PlayWrightAutomation/                      # Core JavaScript Playwright framework (UI, API & Cucumber BDD)
├── PlayWrightAutomation - AI Agents/          # Playwright AI Agents (Planner, Generator, Healer)
├── PlayWrightAutomation - Playwright CLI/     # Playwright CLI & agent skills setup
├── .gitignore                                 # Git ignored files and directories
├── .mcp.json                                  # MCP server configuration
├── greenkart_test_plan.md                     # Generated test plan for GreenKart
├── JavaScript+Code+files.zip                  # Reference JavaScript code archive
├── README.md                                  # Project documentation
└── screenshot-element.png                     # Captured element screenshot artifact
```
---

## ⚙️ Setup & Installation

1. **Clone the repository and go to the project folder:**
   ```bash
   git clone [https://github.com/sebastianmina0/Playwright-JS-TS-Automation-Testing-from-Scratch-Framework.git](https://github.com/sebastianmina0/Playwright-JS-TS-Automation-Testing-from-Scratch-Framework.git)
   cd Playwright-JS-TS-Automation-Testing-from-Scratch-Framework/PlayWrightAutomation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

---

## ▶️ Running Tests

Run these commands from the `PlayWrightAutomation/` directory:

| Command | Action |
| :--- | :--- |
| `npx playwright test` | Run all tests in headless mode |
| `npx playwright test --headed` | Run tests with the browser visible |
| `npx playwright test tests/` | Run only the basic UI test suite |
| `npx playwright test APITesting/` | Run only the API & network interception tests |
| `npx playwright test eventHubTests/` | Run only the EventHub test suite |
| `npx playwright test --ui` | Open Playwright UI Mode |
| `npx playwright test --debug` | Open Playwright Inspector for step-by-step debugging |
| `npx playwright show-report` | View the last HTML test report |
