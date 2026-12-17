import { test } from 'node:test';
import assert from 'node:assert/strict';
import { photosForCycle, shufflePhotos } from '../src/components/standPhotos.js';

test('stand photos are shuffled without losing or modifying the originals', () => {
  const photos = ['a', 'b', 'c', 'd'];
  const result = shufflePhotos(photos, () => 0);
  assert.deepEqual(photos, ['a', 'b', 'c', 'd']);
  assert.deepEqual(result, ['b', 'c', 'd', 'a']);
});

test('successive stand loops cover the photo pool without duplicates on a slide', () => {
  const photos = ['a', 'b', 'c', 'd', 'e'];
  assert.deepEqual(photosForCycle(photos, 0), ['a', 'b', 'c']);
  assert.deepEqual(photosForCycle(photos, 1), ['d', 'e', 'a']);
  assert.deepEqual(photosForCycle(['a', 'b'], 3), ['b', 'a']);
  assert.deepEqual(photosForCycle([], 0), []);
});
