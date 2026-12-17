# QA Automation & API Testing Portfolio

Welcome to my QA portfolio repository! This project demonstrates end-to-end UI automation using **Playwright (JavaScript)** and API testing using **Postman**.

## Project Structure
- `tests/` — Contains automated UI test scripts built with Playwright (including login, add-to-cart, and assertions on SauceDemo).
- `api-tests/` — Contains exported Postman collection JSON files (`API practice.postman_collection.json`) for API validation.

## Tech Stack
- **UI Automation:** Playwright (JavaScript)
- **API Testing:** Postman
- **Tools:** VS Code, Git, GitHub

## How to Run the Playwright Tests Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run all tests:
   ```bash
   npx playwright test
   ```

3. Run a specific test in headed mode (browser visible):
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