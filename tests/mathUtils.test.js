const test = require('node:test');
const assert = require('node:assert');
const { add, subtract } = require('../src/mathUtils');

test('add() returns the sum of two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract() returns the difference of two numbers', () => {
  assert.strictEqual(subtract(5, 3), 2);
});
