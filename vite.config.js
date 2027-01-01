import { defineConfig } from 'vite';
import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import puterLocalhost from './dev/puter-localhost.mjs';

// Ship the AGPL license, notice, and mixed-license texts beside the built app
// so a static deployment always carries its Corresponding Source pointers.
// Files are copied from the repository root at build time to avoid drift.
const copyLicenseFiles = {
  name: 'copy-license-files',
  apply: 'build',
  closeBundle() {
    const out = resolve('dist');
    cpSync(resolve('LICENSE'), resolve(out, 'LICENSE'));
    cpSync(resolve('NOTICE.md'), resolve(out, 'NOTICE.md'));
    cpSync(resolve('LICENSES'), resolve(out, 'LICENSES'), { recursive: true });
  },
};

export default defineConfig({
  plugins: [puterLocalhost('spreadsheet'), copyLicenseFiles],
  base: './',
  build: {
    target: 'es2022',
    cssTarget: 'safari15',
    // SheetJS is ~1 MB of source and only needed when a file is read or
    // written, so io.js imports it dynamically; the warning threshold is
    // raised so that intentional chunk does not trip the build.
    chunkSizeWarningLimit: 1200,
  },
  server: {
    port: 5173,
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
    // The timeout catches a hang, not a slow machine: a few stress tests (whole-sheet pivots,
    // deeply nested clipboard HTML) take several seconds alone and longer beside 2,000 other files.
    testTimeout: 30000,
  },
});
