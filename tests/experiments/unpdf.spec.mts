import { test, expect } from '@playwright/test';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { extractText, getDocumentProxy } from 'unpdf';

test('Extract text from invoice PDF using unpdf', async () => {
  const pdfPath = path.join(process.cwd(), 'wordpress-pdf-invoice-plugin-sample.pdf');
  const buffer = await readFile(pdfPath);
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await extractText(pdf, { mergePages: true });

  expect(text.length).toBeGreaterThan(0);
});

test('Extract text from downloaded invoice using unpdf', async () => {
  const pdfPath = path.join(process.cwd(), 'inovoices', 'sample-invoice.pdf');
  const buffer = await readFile(pdfPath);
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await extractText(pdf, { mergePages: true });

  console.log(text.replace(/\s+/g, ' ').trim());
  expect(text.length).toBeGreaterThan(0);
});

test('Extract and parse invoice data using unpdf', async () => {
  const pdfPath = path.join(process.cwd(), 'inovoices', 'sample-invoice.pdf');
  const buffer = await readFile(pdfPath);
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await extractText(pdf, { mergePages: true });
  const cleanText = text.replace(/\s+/g, ' ').trim();

  const invoiceNumber = cleanText.match(/Invoice Number\s+(INV-\d+)/i)?.[1] ?? null;

  console.log({ invoiceNumber });
  expect(invoiceNumber).toBe('INV-3337');
});
