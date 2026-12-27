import test from 'node:test';
import assert from 'node:assert/strict';
import logic from '../js/logic.js';

const { computeDtScale, computeFinalScore, rectsIntersect } = logic;

test('computeDtScale normalizes framerate delta safely', () => {
  assert.ok(Math.abs(computeDtScale(16.67) - 1) < 1e-3);
  assert.ok(computeDtScale(8.335) < 0.6);
  assert.equal(computeDtScale(500), 50 / 16.67);
});

test('computeFinalScore returns non-negative integer without double counting coins', () => {
  assert.equal(computeFinalScore(250), 250);
  assert.equal(computeFinalScore(-10), 0);
});

test('rectsIntersect detects overlap and separation', () => {
  assert.equal(rectsIntersect({ x: 0, y: 0, width: 10, height: 10 }, { x: 5, y: 5, width: 10, height: 10 }), true);
  assert.equal(rectsIntersect({ x: 0, y: 0, width: 10, height: 10 }, { x: 20, y: 20, width: 10, height: 10 }), false);
});
