'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { evaluate } = require('../scripts/check-audit');

function report(critical, high, moderate = 0, low = 0) {
  return { metadata: { vulnerabilities: { critical, high, moderate, low } } };
}

test('passes when there are no HIGH or CRITICAL vulnerabilities', () => {
  assert.equal(evaluate(report(0, 0)).passed, true);
});
test('fails if HIGH vulnerability exists', () => {
  assert.equal(evaluate(report(0, 1)).passed, false);
});
test('fails if CRITICAL vulnerability exists', () => {
  assert.equal(evaluate(report(1, 0)).passed, false);
});
test('does not fail on MODERATE alone', () => {
  assert.equal(evaluate(report(0, 0, 2)).passed, true);
});
test('rejects missing audit metadata', () => {
  assert.throws(() => evaluate({}), /missing metadata/);
});
