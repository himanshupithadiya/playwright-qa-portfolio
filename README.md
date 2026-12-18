# QA Automation & API Testing Portfolio

A QA portfolio demonstrating UI automation with **Playwright (JavaScript)**, API validation with **Playwright and Postman**, and manual test-case documentation.

## Test Inventory

### SauceDemo UI Tests

| Test File | Coverage |
| --- | --- |
| `Smoke.spec.js` | End-to-end login, cart, checkout, and logout smoke flow |
| `Black-box.spec.js` | Login, inventory, sorting, cart, and checkout scenarios |
| `saucedemo-login-cart.spec.js` | Login and add-to-cart flow |
| `saucedemo-negative-login.spec.js` | Invalid-password and locked-out-user validation |
| `saucedemo-checkout.spec.js` | Complete checkout and order confirmation |
| `saucedemo-sort.spec.js` | Product sorting by price |
| `Add-cart.spec.js` | Add/remove cart actions and logout |
| `Login.spec.js` | Login and inventory navigation |
| `Sorting-dropdown.spec.js` | Product sorting dropdown interaction |

### Security Tests

| Test File | Coverage |
| --- | --- |
| `Security.spec.js` | Protected-route redirects, credential rejection, logout session invalidation, safe checkout input, and sensitive-response checks |

### API Tests

| Test File | Coverage |
| --- | --- |
| `api-check.spec.js` | Valid user email validation and 404 response for an invalid user |
| `saucedemo.api.spec.js` | SauceDemo homepage response and HTML content validation |

### Manual and Postman Tests

| Artifact | Coverage |
| --- | --- |
| `checkout-test-cases.md` | Five checkout test cases covering valid details, required fields, whitespace, leading-zero postal codes, and an empty cart |
| `api-tests/API practice.postman_collection.json` | Postman GET, POST, PUT, and DELETE requests for JSONPlaceholder users |

### Playwright Sample Tests

| Test File | Coverage |
| --- | --- |
| `example.spec.js` | Playwright title and documentation-navigation examples |

## Project Structure

- `tests/` — Playwright UI, security, and API test scripts
- `api-tests/` — Exported Postman collection
- `checkout-test-cases.md` — Manual checkout test scenarios

## Tech Stack

- **UI Automation:** Playwright (JavaScript)
- **API Testing:** Playwright and Postman
- **Tools:** VS Code, Git, GitHub

## Run the Playwright Tests Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run all tests:
   ```bash
   npx playwright test
   ```

3. Run a specific test in headed mode:
   ```bash
   npx playwright test saucedemo-login-cart.spec.js --headed
   ```

4. View the HTML test report:
   ```bash
   npx playwright show-report
   ```

## Author

**Himanshu Pithadiya**  
QA Engineer | Manual Testing, Playwright Automation & Postman API Testing