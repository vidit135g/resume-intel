/* ═══════════════════════════════════════════════════════════════
   File Parser Service
   Extracts text from PDF, DOCX, and TXT files in the browser.
   ═══════════════════════════════════════════════════════════════ */

import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';
import { FILE_CONFIG } from '../utils/constants';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();

/**
 * Detect file type from MIME type and extension.
 */
export function detectFileType(file) {
  const ext = file.name.split('.').pop()?.toLowerCase();
  const mime = file.type;

  if (mime === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (
    mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    ext === 'docx'
  )
    return 'docx';
  if (mime === 'text/plain' || ext === 'txt') return 'txt';

  return null;
}

/**
 * Validate file type and size.
 */
export function validateFile(file) {
  const type = detectFileType(file);
  if (!type) {
    return { valid: false, error: `Unsupported file type. Please upload PDF, DOCX, or TXT.` };
  }

  const maxBytes = FILE_CONFIG.maxSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return { valid: false, error: `File too large. Maximum size is ${FILE_CONFIG.maxSizeMB}MB.` };
  }

  return { valid: true, type };
}

/**
 * Parse a PDF file and extract text.
 */
async function parsePDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pages = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item) => item.str)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    pages.push(pageText);
  }

  const text = pages.join('\n\n');
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  return {
    text,
    metadata: {
      pages: pdf.numPages,
      wordCount,
      fileType: 'pdf',
      fileName: file.name,
      fileSize: file.size,
    },
  };
}

/**
 * Parse a DOCX file and extract text.
 */
async function parseDOCX(file) {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  const text = result.value.trim();
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  return {
    text,
    metadata: {
      pages: Math.ceil(wordCount / 300), // Estimate
      wordCount,
      fileType: 'docx',
      fileName: file.name,
      fileSize: file.size,
    },
  };
}

/**
 * Parse a TXT file.
 */
async function parseTXT(file) {
  const text = await file.text();
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  return {
    text: text.trim(),
    metadata: {
      pages: 1,
      wordCount,
      fileType: 'txt',
      fileName: file.name,
      fileSize: file.size,
    },
  };
}

/**
 * Parse any supported file type.
 * @param {File} file - The file to parse
 * @returns {{ text: string, metadata: object }}
 */
export async function parseFile(file) {
  const validation = validateFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  switch (validation.type) {
    case 'pdf':
      return parsePDF(file);
    case 'docx':
      return parseDOCX(file);
    case 'txt':
      return parseTXT(file);
    default:
      throw new Error('Unsupported file type');
  }
}
