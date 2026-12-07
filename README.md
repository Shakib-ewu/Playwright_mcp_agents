# Playwright MCP Agents

End-to-end test automation for [SauceDemo](https://www.saucedemo.com) with [Playwright](https://playwright.dev), built with an AI-assisted workflow: [Playwright MCP](https://github.com/microsoft/playwright-mcp) lets an agent explore the live application, and three agent roles (planner, generator, healer) turn that exploration into maintainable tests.

## Table of contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Running tests](#running-tests)
- [Project structure](#project-structure)
- [Test coverage](#test-coverage)
- [AI agent workflow](#ai-agent-workflow)
- [Conventions](#conventions)
- [Roadmap](#roadmap)

## Tech stack

| Area | Tool |
|---|---|
| Test runner | `@playwright/test` |
| Language | TypeScript (one earlier suite is still JavaScript) |
| Design pattern | Page Object Model with custom fixtures |
| Browser | Google Chrome |
| Reporting | List and HTML reporters |
| AI tooling | Playwright MCP and custom agent definitions |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20 or later
- [Google Chrome](https://www.google.com/chrome/) (the config uses the installed `chrome` channel)

### Installation

```bash
git clone https://github.com/Shakib-ewu/Playwright_mcp_agents.git
cd Playwright_mcp_agents
npm ci
```

## Running tests

| Task | Command |
|---|---|
| Run all tests | `npm test` |
| Watch the browser | `npm run test:headed` |
| Open the HTML report | `npm run report` |
| Run smoke tests only | `npx playwright test --grep "@smoke"` |
| Run one file | `npx playwright test tests/auth/standard-login.spec.ts` |
| Debug a test | `npx playwright test --debug` |

On failure, Playwright keeps a screenshot and a trace under `test-results/`.

## Project structure

```text
.
├── .github/
│   ├── agents/          # Planner, generator and healer agent definitions
│   └── workflows/       # Copilot environment setup
├── .vscode/mcp.json     # Playwright test MCP server for VS Code
├── specs/               # Human-readable test plans
├── src/
│   ├── fixtures/        # Custom fixtures (import `test` from here)
│   └── pages/           # Page objects
├── tests/
│   ├── auth/            # Authentication specs
│   ├── data/            # Test data
│   ├── saucedemo.spec.js
│   └── seed.spec.ts     # Environment baseline
├── AGENTS.md            # Rules every AI agent must follow
└── playwright.config.js
```

## Test coverage

| Suite | Tests | What it checks |
|---|---|---|
| `tests/seed.spec.ts` | 1 | Login page loads |
| `tests/auth/standard-login.spec.ts` | 1 | Scenario 1.1: standard user logs in |
| `tests/saucedemo.spec.js` | 8 | Rejected and valid logins, cart, checkout validation and order totals |

The login test plan is in [`specs/saucedemo-login.md`](specs/saucedemo-login.md).

**Test data:** the accounts in `tests/data/user.json` are SauceDemo's public demo credentials, shown on its login page. Never commit real credentials.

## AI agent workflow

| Step | Agent | Output |
|---|---|---|
| 1. Plan | [Planner](.github/agents/playwright-test-planner.agent.md) | Explores the app and writes a numbered plan to `specs/` |
| 2. Generate | [Generator](.github/agents/playwright-test-generator.agent.md) | Turns a plan scenario into a spec and page objects |
| 3. Heal | [Healer](.github/agents/playwright-test-healer.agent.md) | Diagnoses failures and fixes them without weakening assertions |

To give an MCP client browser access, register the Playwright MCP server. For example, with Claude Code:

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

## Conventions

The full rules are in [`AGENTS.md`](AGENTS.md). The essentials:

- Import `test` and `expect` from `src/fixtures/base.ts`.
- Keep locators in page objects and assertions in tests.
- Prefer `getByRole`, then `getByLabel`, then `getByTestId`; avoid CSS and XPath.
- Never use `page.waitForTimeout`.
- Tag tests with `@smoke`, `@regression` or `@critical`.
- Never skip or weaken a failing test to make a run pass.

The older `tests/saucedemo.spec.js` predates these rules and does not follow them yet.

## Roadmap

- [ ] Generate login scenarios 1.2 to 1.6 from the plan
- [ ] Migrate `saucedemo.spec.js` to TypeScript and page objects
- [ ] Move the config to `playwright.config.ts` and add type checking
- [ ] Add Allure reporting
- [ ] Add a GitHub Actions workflow that runs the tests with sharding

## Author

[Shakib-ewu](https://github.com/Shakib-ewu)
