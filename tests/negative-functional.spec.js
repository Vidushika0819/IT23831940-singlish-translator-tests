import { test, expect } from "@playwright/test";

test.describe("Negative Functional Tests - IT23831940", () => {
  
  // Helper function to get Sinhala output
  async function getSinhalaOutput(page) {
    await page.waitForTimeout(2500);
    const outputDiv = page.locator("div.h-80").first();
    const text = await outputDiv.textContent().catch(() => "");
    return text ? text.trim() : "";
  }
  
  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
  });

  // ========== JOINED WORDS WITHOUT SPACES ==========

  test("Neg_Fun_0001 - Joined words without spaces", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mamagedharayanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0001 - Input: mamagedharayanavaa");
    console.log("Neg_Fun_0001 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== EXCESSIVE SPACING ==========

  test("Neg_Fun_0002 - Excessive spacing between words", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama          gedhara          yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0002 - Input: mama          gedhara          yanavaa");
    console.log("Neg_Fun_0002 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== SLANG/COLLOQUIAL ==========

  test("Neg_Fun_0003 - Heavy slang expression", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("machang supiri yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0003 - Input: machang supiri yanavaa");
    console.log("Neg_Fun_0003 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== LONG PARAGRAPH (≥300 CHARACTERS) ==========

  test("Neg_Fun_0004 - Long paragraph input", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    const longText = "mama gedhara yanavaa. mama kaeema kanavaa. mama vaeda karanavaa. mama balan innavaa. mama yanavaa gedhara. api yanavaa paasal. oyaa enavaa gedhara. eyaa yanavaa gedhara. api kanavaa kaeema. oyaalaa enavadha gedhara. mama yanavaa paasal. api enavaa heta. oyaa giyaa iiyee. eyaa enavaa heta. api yanavaa issarahata.";
    await inputField.fill(longText);
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0004 - Input length:", longText.length, "characters");
    console.log("Neg_Fun_0004 - Output length:", output.length);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== SIMPLE SENTENCE (FOR COMPARISON) ==========

  test("Neg_Fun_0005 - Simple sentence baseline", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama gedhara yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0005 - Input: mama gedhara yanavaa");
    console.log("Neg_Fun_0005 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== EXCESSIVE PUNCTUATION ==========

  test("Neg_Fun_0006 - Excessive punctuation marks", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama!!!??? gedhara??? yanavaa!!!");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0006 - Input: mama!!!??? gedhara??? yanavaa!!!");
    console.log("Neg_Fun_0006 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== NUMBERS MIXED WITH WORDS ==========

  test("Neg_Fun_0007 - Numbers mixed directly with words", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama123gedhara456yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0007 - Input: mama123gedhara456yanavaa");
    console.log("Neg_Fun_0007 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== COMPLEX MIXED LANGUAGE ==========

  test("Neg_Fun_0008 - Complex mixed language with English", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("machan mata meeting ekee link eka evanna puLuvandha?");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0008 - Input: machan mata meeting ekee link eka evanna puLuvandha?");
    console.log("Neg_Fun_0008 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== EXTREME COLLOQUIAL ==========

  test("Neg_Fun_0009 - Extreme colloquial phrasing", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("adoo vaedak eeka hariyata karapan.");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0009 - Input: adoo vaedak eeka hariyata karapan.");
    console.log("Neg_Fun_0009 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== MULTIPLE WORDS JOINED ==========

  test("Neg_Fun_0010 - Multiple words joined together", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("matapaankannaoonee");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0010 - Input: matapaankannaoonee");
    console.log("Neg_Fun_0010 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

});