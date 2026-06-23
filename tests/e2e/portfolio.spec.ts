import { test, expect } from "@playwright/test";

test.describe("Conversational portfolio (ChatGPT clone)", () => {
  test("loads the chat empty-state with AI Nitish intro", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("AI Nitish");
  });

  test("shows starter suggestions", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Who is Nitish?" })).toBeVisible();
  });

  test("asking a question returns an assistant response", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Why should we hire him?" }).click();
    await expect(page.getByText(/production-grade|end-to-end|Nitish/i).first()).toBeVisible({
      timeout: 15_000,
    });
  });

  test("triggers a rich widget from a starter", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Show his projects" }).click();
    await expect(page.getByText("BizAgentX").first()).toBeVisible({ timeout: 15_000 });
  });

  test("/chat redirects to the unified app", async ({ page }) => {
    await page.goto("/chat");
    await expect(page).toHaveURL("/");
  });
});
