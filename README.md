# Workflow Resit 1 
This project is a resit assignment focused on improving development workflow, code quality, and testing practices.  
The goal is to configure ESLint, Prettier, commit hooks, unit testing (Vitest), and end-to-end testing (Playwright).

This repository is a fork of the Noroff workflow assignment starter project.

---

## 📦 Installation

Clone the repository and install dependencies:

```bash
npm install


---

## 🧹 Code Quality Tools

## ESLint

ESLint is configured to lint all JavaScript files and handle globals used in test environments.

Run linting manually:

npm run lint

## Prettier

Prettier is used for consistent formatting.

Format the entire project:

npm run format

## Husky + lint-staged

Pre-commit hooks automatically:

* format staged files with Prettier

* lint staged JavaScript files with ESLint

This ensures code quality before each commit.

---

## 🧪 Unit Testing (Vitest)

Vitest is configured for unit testing under the `/js/utils` directory.

Run unit tests:

```bash
npm run test
```

### **Unit Tests Implemented:**

#### `calculateTotalCookingTime`

* Adds two positive numbers
* Works with zero values
* Treats negative values as zero
* Handles non-numeric or missing inputs safely

#### `formatRecipeTitle`

* Capitalizes each word
* Handles lowercase, uppercase, and mixed case
* Handles empty or missing inputs
* Handles multiple spaces between words

#### `createTitle`

* Trims extra spaces
* Returns correct formatted title (`<title> | Resit Recipes`)
* Handles lowercase, uppercase, mixed case
* Handles empty or missing values

All tests are located in:

```
js/utils/*.test.js
```

---

## 🌐 End-to-End Testing (Playwright)

Playwright is used for full browser-based testing.

Run E2E tests:

```bash
npm run test:e2e
```

### **Playwright test includes: “Forgot Password” flow**

* Navigate to the login page
* Click the **Forgot Password?** link
* **Success scenario:**

  * Enter `workflow@noroff.no`
  * Submit the form
  * Check for a success message
* **Error scenario:**

  * Enter a non-existent email
  * Submit the form
  * Check for an error message

E2E tests are located in:

```
/e2e/forgot-password.spec.js
```

### **Local Server**

The project is viewed locally using a development server such as **Live Server** in VS Code.
Default base URL in Playwright:

```
http://127.0.0.1:5500
```

---

## 🧰 Available Scripts

| Script             | Description                     |
| ------------------ | ------------------------------- |
| `npm run lint`     | Run ESLint                      |
| `npm run format`   | Format files using Prettier     |
| `npm run test`     | Run unit tests with Vitest      |
| `npm run test:e2e` | Run Playwright end-to-end tests |

---

## 🔀 Pull Request

All work for this assignment is done on the `workflow` branch.
A Pull Request has been opened from:

```
workflow → main
```

This PR must remain open and unmerged for grading.

---

## ✔ Status

* ESLint configured
* Prettier configured
* Husky + lint-staged active
* Vitest installed with all required unit tests
* Playwright installed with required E2E test
* README updated

---

## 📄 License

This project is for educational purposes (Noroff) and not intended for production use.

```

---