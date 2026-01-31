import { test, expect } from "@playwright/test";

test.describe("Positive Functional Tests - IT23831940", () => {
  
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

  // ========== SIMPLE SENTENCES ==========

  test("Pos_Fun_0001 - Simple sentence: api paasal yanavaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("api paasal yanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0001 - Input: api paasal yanavaa.");
    console.log("Pos_Fun_0001 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0002 - Simple sentence: mata bath oonee", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mata bath oonee.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0002 - Input: mata bath oonee.");
    console.log("Pos_Fun_0002 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== COMPOUND SENTENCES ==========

  test("Pos_Fun_0003 - Compound sentence with conjunction", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama gedhara yanavaa saha api kaeema kanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0003 - Input: mama gedhara yanavaa saha api kaeema kanavaa.");
    console.log("Pos_Fun_0003 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== COMPLEX SENTENCES ==========

  test("Pos_Fun_0004 - Complex sentence with condition", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oya enavaanam mama balan innavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0004 - Input: oya enavaanam mama balan innavaa.");
    console.log("Pos_Fun_0004 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== INTERROGATIVE (QUESTIONS) ==========

  test("Pos_Fun_0005 - Interrogative: oyaata kohomadha?", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaata kohomadha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0005 - Input: oyaata kohomadha?");
    console.log("Pos_Fun_0005 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0006 - Interrogative: oyaa kavadhdha enna hithan inne?", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaa kavadhdha enna hithan inne?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0006 - Input: oyaa kavadhdha enna hithan inne?");
    console.log("Pos_Fun_0006 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== IMPERATIVE (COMMANDS) ==========

  test("Pos_Fun_0007 - Imperative: vahaama enna", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("vahaama enna.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0007 - Input: vahaama enna.");
    console.log("Pos_Fun_0007 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0008 - Imperative: mata kiyanna", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mata kiyanna.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0008 - Input: mata kiyanna.");
    console.log("Pos_Fun_0008 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== POSITIVE VS NEGATIVE FORMS ==========

  test("Pos_Fun_0009 - Positive form: mama ehema karanavaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama ehema karanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0009 - Input: mama ehema karanavaa.");
    console.log("Pos_Fun_0009 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0010 - Negative form: mama ehema karannee naehae", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama ehema karannee naehae.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0010 - Input: mama ehema karannee naehae.");
    console.log("Pos_Fun_0010 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== GREETINGS ==========

  test("Pos_Fun_0011 - Greeting: aayuboovan!", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("aayuboovan!");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0011 - Input: aayuboovan!");
    console.log("Pos_Fun_0011 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== MULTI-WORD EXPRESSIONS ==========

  test("Pos_Fun_0012 - Multi-word: mata oona", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mata oona.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0012 - Input: mata oona.");
    console.log("Pos_Fun_0012 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0013 - Multi-word: gihin enna", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("gihin enna.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0013 - Input: gihin enna.");
    console.log("Pos_Fun_0013 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== REPEATED WORDS FOR EMPHASIS ==========

  test("Pos_Fun_0014 - Repeated words: hari hari", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("hari hari.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0014 - Input: hari hari.");
    console.log("Pos_Fun_0014 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== TENSE VARIATIONS ==========

  test("Pos_Fun_0015 - Past tense: mama iiyee gedhara giyaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama iiyee gedhara giyaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0015 - Input: mama iiyee gedhara giyaa.");
    console.log("Pos_Fun_0015 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0016 - Present tense: mama dhaen vaeda karanavaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama dhaen vaeda karanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0016 - Input: mama dhaen vaeda karanavaa.");
    console.log("Pos_Fun_0016 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0017 - Future tense: mama heta enavaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama heta enavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0017 - Input: mama heta enavaa.");
    console.log("Pos_Fun_0017 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== PRONOUN VARIATIONS ==========

  test("Pos_Fun_0018 - Plural pronoun: oyaalaa enavadha?", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaalaa enavadha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0018 - Input: oyaalaa enavadha?");
    console.log("Pos_Fun_0018 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== MIXED SINGLISH + ENGLISH ==========

  test("Pos_Fun_0019 - English term: mama computer balagannava", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama computer balagannava.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0019 - Input: mama computer balagannava.");
    console.log("Pos_Fun_0019 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== PUNCTUATION ==========

  test("Pos_Fun_0020 - With punctuation: oyaa enavadha?", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaa enavadha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0020 - Input: oyaa enavadha?");
    console.log("Pos_Fun_0020 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== NUMBERS ==========

  test("Pos_Fun_0021 - With numbers: mama 100 ganna oonee", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama 100 ganna oonee.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0021 - Input: mama 100 ganna oonee.");
    console.log("Pos_Fun_0021 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== TIME REFERENCE ==========

  test("Pos_Fun_0022 - Time reference: 7.30 ta enna", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("7.30 ta enna.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0022 - Input: 7.30 ta enna.");
    console.log("Pos_Fun_0022 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== COMMON EXPRESSIONS ==========

  test("Pos_Fun_0023 - Common expression: api yamu", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("api yamu.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0023 - Input: api yamu.");
    console.log("Pos_Fun_0023 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  // ========== POLITE REQUEST ==========

  test("Pos_Fun_0024 - Polite request: kiyanna puLuvandha?", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("kiyanna puLuvandha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0024 - Input: kiyanna puLuvandha?");
    console.log("Pos_Fun_0024 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

});