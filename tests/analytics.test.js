// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { trackEvent, trackExport } from '../src/lib/analytics.js';
import { Doc } from '../src/lib/doc.js';
import * as P from '../src/lib/puter.js';
import { installMockPuter } from './helpers/mock-puter.js';
import { memoryStorage } from './helpers/memory-storage.js';

// Analytics is disabled in this unofficial zh-TW edition: hooks are no-ops and
// must never call any global sink, while app actions keep working.
let doc;
beforeEach(() => {
  vi.stubGlobal('analyticsSink', vi.fn());
  vi.stubGlobal('localStorage', memoryStorage());
  installMockPuter();
  window.puter = globalThis.puter;
});
afterEach(() => {
  doc?.destroy(); doc = null;
  vi.restoreAllMocks(); vi.unstubAllGlobals();
  delete globalThis.puter; delete window.puter;
  document.body.replaceChildren();
});

it('event hooks are no-ops that never throw or call a sink', () => {
  expect(() => trackEvent('Spreadsheet Edited')).not.toThrow();
  expect(() => trackEvent('Spreadsheet Saved', { method: 'manual' })).not.toThrow();
  expect(() => trackExport('Private payroll.xlsx', 'browser')).not.toThrow();
  expect(analyticsSink).not.toHaveBeenCalled();
});

it('cloud saves and copies still work without analytics events', async () => {
  doc = Doc.blank();
  doc.wb.setInput(doc.wb.activeSheetId, 0, 0, 'Private data');
  const write = puter.fs.write;
  puter.fs.write = async () => { throw new Error('quota'); };
  await expect(doc.save()).rejects.toThrow('quota');
  puter.fs.write = write;
  expect(await doc.save()).toBe(true);
  expect(await doc.save()).toBe(true);
  doc.wb.setInput(doc.wb.activeSheetId, 0, 0, 'Changed data');
  expect(await doc.save({ auto: true })).toBe(true);
  expect(await doc.saveAs('Private copy')).toBeNull();
  expect(await doc.saveAs('Private copy')).toBe('A file with that name already exists');
  expect(analyticsSink).not.toHaveBeenCalled();
});

it('browser export and AI answers still work without analytics events', async () => {
  vi.stubGlobal('URL', { createObjectURL: () => 'blob:export', revokeObjectURL: vi.fn() });
  vi.useFakeTimers();
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  try {
    P.downloadBlob(new Blob(['secret']), 'Private.csv');
    vi.runAllTimers();
  } finally { vi.useRealTimers(); }
  window.puter.ai = { chat: vi.fn().mockResolvedValue({ message: { content: [{ text: 'Private answer' }] } }) };
  expect(await P.aiChat('Private prompt', { feature: 'ask-data' })).toBe('Private answer');
  expect(analyticsSink).not.toHaveBeenCalled();
});
