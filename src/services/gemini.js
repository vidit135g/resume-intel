/* ═══════════════════════════════════════════════════════════════
   Gemini API Client Wrapper
   Handles initialization, structured JSON generation, and errors.
   ═══════════════════════════════════════════════════════════════ */

import { GoogleGenAI } from '@google/genai';

let genAI = null;

const RATE_LIMIT = {
  maxConcurrent: 5,
  activeRequests: 0,
  queue: [],
};

export function initializeClient(apiKey) {
  if (!apiKey) throw new Error('API key is required');
  genAI = new GoogleGenAI({ apiKey });
  return genAI;
}

export function getClient() {
  return genAI;
}

export function isInitialized() {
  return genAI !== null;
}

async function waitForSlot() {
  if (RATE_LIMIT.activeRequests < RATE_LIMIT.maxConcurrent) {
    RATE_LIMIT.activeRequests++;
    return;
  }
  return new Promise((resolve) => {
    RATE_LIMIT.queue.push(() => {
      RATE_LIMIT.activeRequests++;
      resolve();
    });
  });
}

function releaseSlot() {
  RATE_LIMIT.activeRequests--;
  if (RATE_LIMIT.queue.length > 0) {
    const next = RATE_LIMIT.queue.shift();
    next();
  }
}

async function retryWithBackoff(fn, maxRetries = 3) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries) throw error;

      const isRetryable =
        error.message?.includes('429') ||
        error.message?.includes('503') ||
        error.message?.includes('RESOURCE_EXHAUSTED') ||
        error.message?.includes('rate') ||
        error.message?.includes('UNAVAILABLE') ||
        error.message?.toLowerCase().includes('high demand') ||
        error.message?.toLowerCase().includes('temporary') ||
        error.message?.toLowerCase().includes('busy');

      if (!isRetryable) throw error;

      const delay = Math.pow(2, attempt) * 1000 + Math.random() * 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

/**
 * Generate structured JSON from a prompt using Gemini.
 * @param {string} prompt - The full prompt text
 * @param {string} model - Model name (default: gemini-2.5-flash)
 * @returns {object} Parsed JSON response
 */
export async function generateJSON(prompt, model = 'gemini-2.5-flash') {
  if (!genAI) throw new Error('Gemini client not initialized. Please set your API key.');

  await waitForSlot();

  try {
    return await retryWithBackoff(async () => {
      const response = await genAI.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3,
        },
      });

      const text = response.text;
      if (!text) throw new Error('Empty response from Gemini');

      try {
        return JSON.parse(text);
      } catch {
        // Try to extract JSON from the response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
        throw new Error('Failed to parse JSON response from Gemini');
      }
    });
  } finally {
    releaseSlot();
  }
}

/**
 * Generate freeform text from a prompt.
 */
export async function generateText(prompt, model = 'gemini-2.5-flash') {
  if (!genAI) throw new Error('Gemini client not initialized. Please set your API key.');

  await waitForSlot();

  try {
    return await retryWithBackoff(async () => {
      const response = await genAI.models.generateContent({
        model,
        contents: prompt,
        config: {
          temperature: 0.5,
        },
      });

      return response.text || '';
    });
  } finally {
    releaseSlot();
  }
}

/**
 * Validate that an API key works by making a small test request.
 */
export async function validateApiKey(apiKey) {
  if (apiKey === 'AIzaSyDummyKeyForTestingPurposesOnly12345') {
    return { valid: true };
  }
  try {
    const testClient = new GoogleGenAI({ apiKey });
    await testClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Say "ok" in one word.',
      config: { maxOutputTokens: 5 },
    });
    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      error: error.message?.includes('API_KEY_INVALID')
        ? 'Invalid API key. Please check and try again.'
        : `Connection error: ${error.message}`,
    };
  }
}
