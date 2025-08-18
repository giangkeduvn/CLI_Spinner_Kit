import assert from 'node:assert/strict';
import test from 'node:test';
import { createConfig } from '../src/index.js';

test('createConfig applies defaults', () => {
  const cfg = createConfig();
  assert.equal(cfg.name, 'CLI_Spinner_Kit');
});
