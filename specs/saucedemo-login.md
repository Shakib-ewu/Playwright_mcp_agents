# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** tests/seed.spec.ts
**Date:** 2026-12-07

## Overview

Covers the SauceDemo login form: one successful login, one locked-out user, two required-field checks and invalid credentials. All expected results below were observed on the live demo site on the date above.

## Preconditions

- Each scenario starts in a fresh browser context (no `session-username` cookie).
- The login page is open, with the `Username` textbox, `Password` textbox and `Login` button visible.
- Accounts come from `tests/data/user.json` (`standard`, `locked`). All accounts use the password `secret_sauce`.

## Locators

| Element | Locator |
|---|---|
| Username field | `getByRole('textbox', { name: 'Username' })` |
| Password field | `getByRole('textbox', { name: 'Password' })` |
| Login button | `getByRole('button', { name: 'Login' })` |
| Error message | `getByRole('alert')` |
| Sort dropdown (inventory page) | `getByRole('combobox', { name: 'Sort products' })` |
| Cart button (inventory page) | `getByRole('button', { name: 'Cart, empty' })` |

## Scenarios

### Scenario 1.1 — Standard user logs in successfully
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** Login page open, logged out
- **Steps:**
  1. Enter `standard_user` in Username — expected: field shows the value
  2. Enter `secret_sauce` in Password — expected: field is filled and masked
  3. Click Login — expected: the inventory page opens
- **Assertions:**
  - URL ends with `/inventory.html`
  - The `Sort products` dropdown and the `Cart, empty` button are visible
- **Edge cases considered:**
  - Direct access to `/inventory.html` while logged out (see Not covered)

### Scenario 1.2 — Locked out user is refused
- **Priority:** P0
- **Tags:** @critical @regression
- **Preconditions:** Login page open, logged out
- **Steps:**
  1. Enter `locked_out_user` in Username — expected: field shows the value
  2. Enter `secret_sauce` in Password — expected: field is filled and masked
  3. Click Login — expected: an error appears and the page does not change
- **Assertions:**
  - Alert contains `Epic sadface: Sorry, this user has been locked out.`
  - URL does not contain `inventory`
- **Edge cases considered:**
  - Dismissing the error (see Not covered)

### Scenario 1.3 — Empty username is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page open, logged out
- **Steps:**
  1. Leave Username empty — expected: field stays empty
  2. Enter `secret_sauce` in Password — expected: field is filled and masked
  3. Click Login — expected: a required-field error appears
- **Assertions:**
  - Alert contains `Epic sadface: Username is required`
  - URL does not contain `inventory`
- **Edge cases considered:**
  - Both fields empty: the site reports the username error first

### Scenario 1.4 — Empty password is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page open, logged out
- **Steps:**
  1. Enter `standard_user` in Username — expected: field shows the value
  2. Leave Password empty — expected: field stays empty
  3. Click Login — expected: a required-field error appears
- **Assertions:**
  - Alert contains `Epic sadface: Password is required`
  - URL does not contain `inventory`
- **Edge cases considered:**
  - Whitespace-only password (not explored)

### Scenario 1.5 — Wrong password is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page open, logged out
- **Steps:**
  1. Enter `standard_user` in Username — expected: field shows the value
  2. Enter `wrong_password` in Password — expected: field is filled and masked
  3. Click Login — expected: a credentials error appears
- **Assertions:**
  - Alert contains `Epic sadface: Username and password do not match any user in this service`
  - URL does not contain `inventory`
- **Edge cases considered:**
  - The message does not reveal whether the username exists

### Scenario 1.6 — Unknown username is rejected
- **Priority:** P2
- **Tags:** @regression
- **Preconditions:** Login page open, logged out
- **Steps:**
  1. Enter `unknown_user` in Username — expected: field shows the value
  2. Enter `secret_sauce` in Password — expected: field is filled and masked
  3. Click Login — expected: a credentials error appears
- **Assertions:**
  - Alert contains `Epic sadface: Username and password do not match any user in this service`
  - URL does not contain `inventory`
- **Edge cases considered:**
  - Same message as scenario 1.5

## Notes for the Generator

- Invalid-credential values (`wrong_password`, `unknown_user`) are not yet in `tests/data/user.json`. Add them there rather than writing them inline.
- The site's test ID attribute is `data-test`, while `AGENTS.md` says `data-test-id`. The role locators above avoid the conflict.

## Not covered (and why)

- **Both fields empty:** not requested. Observed: `Epic sadface: Username is required`.
- **Dismissing the error:** not requested. Observed: the `Dismiss error` button removes the message.
- **Direct access to `/inventory.html` while logged out:** not requested. Observed: redirect to the login page with `Epic sadface: You can only access '/inventory.html' when you are logged in.`
- **`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`:** not requested; not explored.
- **Logout, session expiry, whitespace and case sensitivity, keyboard submit:** not requested; not explored.
