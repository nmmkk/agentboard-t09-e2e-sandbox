import assert from 'node:assert/strict';
import test from 'node:test';

import { greeting } from './greeting.js';

test('returns a greeting for the provided name', () => {
  assert.equal(greeting('T09'), 'Hello, T09!');
});
