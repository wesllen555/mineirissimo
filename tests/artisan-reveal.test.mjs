import assert from 'node:assert/strict';
import test from 'node:test';
import { artisanReveal } from '../src/utils/artisanReveal.ts';

test('the reveal is confined to the first transition and is reversible', () => {
  for (const p of [0, 0.51, 0.99, 1, 3]) assert.equal(artisanReveal(p).opacity, 0);
  assert.equal(artisanReveal(0.73).opacity, 1);
  assert.equal(artisanReveal(0.73).labelOpacity, 1);
  assert.ok(artisanReveal(0.60).edgeX < artisanReveal(0.70).edgeX);
  assert.ok(artisanReveal(0.89).topFraction < artisanReveal(0.73).topFraction);
  assert.deepEqual(artisanReveal(0.60), artisanReveal(0.60));
});
