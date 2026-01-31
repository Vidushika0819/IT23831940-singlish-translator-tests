import { test, expect } from "@playwright/test";

test.describe("UI Tests - IT23831940", () => {

  test("Pos_UI_0001 - Real-time output generation without button click", async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    const inputField = page.locator('textarea').first();
    const outputDiv = page.locator("div.h-80").first();
    
    // Type sentence character by character to test real-time behavior
    await inputField.fill("mama yanavaa");
    await page.waitForTimeout(3000);
    
    const output = await outputDiv.textContent().catch(() => "");
    console.log("Pos_UI_0001 - Input: mama yanavaa");
    console.log("Pos_UI_0001 - Output:", output.trim());
    
    // Verify output exists and contains expected Sinhala text
    expect(output.trim().length).toBeGreaterThan(0);
    expect(output).toContain("මම");
    expect(output).toContain("යනවා");
  });

});