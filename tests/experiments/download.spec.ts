import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

test('Download a file', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/FileDownload.html');
  const downloadLink = page.locator('.btn-primary');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    downloadLink.click(),
  ]);

  const downloadsDir = path.join(process.cwd(), 'downloads');
  fs.mkdirSync(downloadsDir, { recursive: true });
  const savePath = path.join(downloadsDir, download.suggestedFilename());

  await download.saveAs(savePath);

  expect(fs.existsSync(savePath)).toBe(true);
  expect(fs.statSync(savePath).size).toBeGreaterThan(0);
});

test('Download invoice pdf from URL', async ({ request }) => {
  const downloadsDir = path.join(process.cwd(), 'inovoices');
  fs.mkdirSync(downloadsDir, { recursive: true });

  const response = await request.get(
    'https://slicedinvoices.com/pdf/wordpress-pdf-invoice-plugin-sample.pdf',
  );

  expect(response.ok()).toBeTruthy();

  const savePath = path.join(downloadsDir, 'sample-invoice.pdf');
  fs.writeFileSync(savePath, await response.body());

  expect(fs.existsSync(savePath)).toBe(true);
  expect(fs.statSync(savePath).size).toBeGreaterThan(0);
});

test('Download invoice pdf from URL using button', async ({ page }) => {
  await page.goto('https://slicedinvoices.com/pdf/wordpress-pdf-invoice-plugin-sample.pdf');
  await page.waitForLoadState('networkidle');

  const downloadButton = page
    .locator('iframe[name="11AC0354E6C38AFD30D5670CED17F1EA"]')
    .contentFrame()
    .getByRole('button', { name: 'Download' });

  await expect(downloadButton).toBeVisible();

  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 10000 }),
    downloadButton.click(),
  ]);

  const downloadsDir = path.join(process.cwd(), 'inovoices');
  fs.mkdirSync(downloadsDir, { recursive: true });
  const savePath = path.join(downloadsDir, download.suggestedFilename());

  await download.saveAs(savePath);

  expect(fs.existsSync(savePath)).toBe(true);
  expect(fs.statSync(savePath).size).toBeGreaterThan(0);
});
