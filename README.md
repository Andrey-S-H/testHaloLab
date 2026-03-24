README — HALOLABPROJECT

Overview
Name: HALOLABPROJECT
Stack: Playwright + TypeScript
Goal: E2E automation for the public site https://raven.gg/ — implemented 4 flows:

- Homepage & Navigation
- Authentication Entry (UI)
- Interactive UI Behavior
- Product List Request Interception (safe mocking)

Project structure
page-objects/
tests/
test-data/
playwright.config.ts
package.json

Key files

- page-objects/homePage.ts
- page-objects/authModal.ts
- page-objects/esportsDropdownFlow.ts
- page-objects/interceptionFlow.ts
- tests/01_flowOne.spec.ts
- tests/02_flowTwo.spec.ts
- tests/03_flowThree.spec.ts
- tests/04_flowFour.spec.ts
- test-data/testData.json

Setup
Requirements

- Node.js
- npm
  Install
  git clone <your-repo-url>
  cd HALOLABPROJECT
  npm ci
  npx playwright install

Run tests

- Run all tests:
  npx playwright test

- Run a single test:
  npx playwright test tests/01_flowOne.spec.ts

- HTML report:
  npx playwright test --reporter=html
  npx playwright show-report

Flows mapping (short)

- Flow 1 — Homepage
  tests/01_flowOne.spec.ts + page-objects/homePage.ts — hero, primary CTA, CTA click, secondary link, negative assertion.
- Flow 2 — Authentication UI
  tests/02_flowTwo.spec.ts + page-objects/authModal.ts — open form, required validation, invalid credentials, error visibility and association.
- Flow 3 — Interactive UI
  tests/03_flowThree.spec.ts + page-objects/esportsDropdownFlow.ts — interact with dynamic component, verify state change.
- Flow 4 — Product List Interception
  tests/04_flowFour.spec.ts + page-objects/interceptionFlow.ts — mock 200 (products), mock empty, mock 500, negative (abort).

Test data

- test-data/testData.json — HTML fragments and base64 templates.
- When using HTML from JSON, normalize strings if needed:
  html = html.replace(/\\n/g, '\n');

Quick commands
npm ci
npx playwright install
npx playwright test
npx playwright test tests/04_flowFour.spec.ts -g "check200PresentGoods"
npx playwright test --reporter=html
npx playwright show-report

Theory

1️⃣ Locator Strategy Principles

1What logic do you use when selecting locators?

I pick locators that are reliable, meaningful, and not tied to layout. First I look for test attributes (data-test), then semantic hooks (roles, labels), then visible text. If none exist, I use stable attributes like id or name.

2How do you prioritize different selector strategies?

1 — data-test 2 — ARIA / getByRole 3 — Visible text / getByText 4 — id / name 5 — CSS selectors 6 — XPath

3Which locators do you consider the most stable and why?

- data-test / data-testid
  These are the best choice because they are added specifically for automation, do not affect UI or styling, and are unlikely to change during visual refactors.
- ARIA and roles (getByRole / getByLabel)
  Semantic locators reflect the element’s purpose (button, link, textbox). They are tied to accessibility and user intent, so they remain stable across layout changes.
- id and name attributes
  Stable when they are unique and managed as part of the component contract. Use them when the team guarantees they won’t be auto‑generated or frequently changed.
- Visible text (getByText / role with name)
  Good when the visible label is stable and not frequently localized. It’s readable and maps directly to what users see.
- CSS selectors
  Acceptable when no better hooks exist and the DOM structure is stable (for example ul > li or .nav-item).
- XPath as last resort
  Use only for complex relationships that CSS cannot express. It’s more brittle and harder to read, so prefer other options first

4When is it acceptable to use CSS/XPath?
Use CSS when the DOM structure is stable and there are no better semantic hooks. CSS is good for simple, shallow relationships like ul > li, .nav-item, or a specific class on a container. Prefer CSS when it is readable and unlikely to break after layout changes.
Use XPath when you need complex tree navigation that CSS cannot express, for example selecting an element based on a sibling’s text or a combination of attributes and positions.

5How do you minimize flakiness related to locators?

- Avoid brittle patterns
  I do not rely on auto‑generated class names, long class chains, or positional selectors
- Before interacting I wait for meaningful states: toBeVisible, toBeEnabled
- Synchronize with network or loaders
  If an action triggers data loading, I wait for the API response or for a spinner to hide
- I ask devs to add and keep stable data-test attributes and document locator contracts to prevent accidental breaks.

2️⃣ When to Use E2E Tests
1In which situations are E2E tests justified?

E2E tests are justified when you need to verify full user journeys, integrations between systems, or critical business flows that must work end‑to‑end in a production‑like environment.

2What types of flows are best suited for E2E automation?

End‑to‑end tests are most valuable for flows that must work as a whole across the UI, backend, and external systems. I pick E2E for high‑risk, high‑value user journeys where a failure impacts users or business directly.

3What scenarios should NOT be covered by E2E tests and why?

3.1Low‑value UI details
Pixel‑perfect styling, minor layout tweaks, or transient animations that don’t affect user flows.

3.2Extensive data permutations and edge cases
Every possible data combination, huge datasets, or exhaustive validation matrices.

3.3Pure unit logic and small functions
Unit‑level business rules, pure functions, and utilities should be covered by unit tests.

3.4Component UI behavior that can be tested in isolation

3.5Performance, load, and stress testing

4How do you determine which flows are business-critical?

Business‑critical flows are user journeys whose failure causes direct user harm, revenue loss, legal/compliance risk, or major operational disruption. I treat these flows as high priority for E2E coverage.

Contact
Author: Andrey Shulgin
Mobile: +380952034032
LinkedIn: https://www.linkedin.com/in/andrii-shulgin-440184224/
Telegram: @Andrii_sh_18
