import { test, expect } from "@playwright/test";

test.describe("Forgot Password flow", () => {
  const loginPath = "/login/"; // si ton login est dans /login/index.html
  const forgotPasswordLinkText = "Forgot Password?";

  test("success scenario: known email", async ({ page }) => {
    await page.goto(loginPath);

    await page.getByRole("link", { name: forgotPasswordLinkText }).click();

    // Champ email – on cible l'input directement
    const emailInput = page.locator('input[type="email"]');
    await emailInput.fill("workflow@noroff.no");

    // Bouton pour envoyer
    await page.getByRole("button", { name: /submit|send|reset/i }).click();

    // Message de succès (le texte exact peut être différent → le test peut échouer, c'est OK)
    await expect(
      page.getByText(/password reset instructions|email has been sent/i)
    ).toBeVisible();
  });

  test("error scenario: unknown email", async ({ page }) => {
    await page.goto(loginPath);

    await page.getByRole("link", { name: forgotPasswordLinkText }).click();

    const emailInput = page.locator('input[type="email"]');
    await emailInput.fill("nonexistent@noroff.no");

    await page.getByRole("button", { name: /submit|send|reset/i }).click();

    await expect(
      page.getByText(/error|not found|no account|invalid email/i)
    ).toBeVisible();
  });
});
