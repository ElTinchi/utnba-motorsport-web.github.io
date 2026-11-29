import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldConserveData } from '../src/utils/connection.js';

test('conserves data for explicit data saving and slow connections', () => {
  assert.equal(shouldConserveData({ saveData: true, effectiveType: '4g' }), true);
  for (const effectiveType of ['slow-2g', '2g', '3g']) {
    assert.equal(shouldConserveData({ effectiveType }), true);
  }
  assert.equal(shouldConserveData({ effectiveType: '4g' }), false);
  assert.equal(shouldConserveData(undefined), false);
});
