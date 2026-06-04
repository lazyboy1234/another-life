import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(__dirname, 'portrait-sheet.html');
const outDir = path.join(__dirname, 'portrait-screenshots');

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1400, height: 900 });

await page.goto(`file://${htmlPath}`);
await page.waitForLoadState('networkidle');
await page.waitForTimeout(500);

// Full sheet screenshot
await page.screenshot({ path: path.join(outDir, 'all-portraits.png'), fullPage: true });
console.log('✓ all-portraits.png');

// Close-up of each hair grid cell
const hairCells = await page.locator('#hair-grid .cell').all();
for (let i = 0; i < hairCells.length; i++) {
  await hairCells[i].screenshot({ path: path.join(outDir, `hair-${i}.png`) });
}
console.log(`✓ hair-0..${hairCells.length-1}.png`);

// Close-up of each shirt grid cell
const shirtCells = await page.locator('#shirt-grid .cell').all();
for (let i = 0; i < shirtCells.length; i++) {
  await shirtCells[i].screenshot({ path: path.join(outDir, `shirt-${i}.png`) });
}
console.log(`✓ shirt-0..${shirtCells.length-1}.png`);

// Problem cases close-up
await page.locator('#close-grid').screenshot({ path: path.join(outDir, 'problem-closeup.png') });
console.log('✓ problem-closeup.png');

await browser.close();
console.log(`\nAll screenshots saved to: ${outDir}`);
