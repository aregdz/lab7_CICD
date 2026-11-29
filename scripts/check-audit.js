'use strict';
// Quality Gate по реальному JSON-отчёту npm audit.
const fs = require('node:fs');
const path = require('node:path');

function evaluate(report) {
  const counts = { critical: 0, high: 0, moderate: 0, low: 0 };
  const metadata = report.metadata && report.metadata.vulnerabilities;
  if (!metadata || typeof metadata !== 'object') {
    throw new Error('Invalid npm audit JSON: missing metadata.vulnerabilities');
  }
  for (const key of Object.keys(counts)) {
    const n = metadata[key];
    if (!Number.isInteger(n) || n < 0) {
      throw new Error(`Invalid npm audit JSON: metadata.vulnerabilities.${key}`);
    }
    counts[key] = n;
  }
  return { counts, passed: counts.critical === 0 && counts.high === 0 };
}

function main(file) {
  const report = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
  const result = evaluate(report);
  console.log('SCA report:', file);
  console.log('CRITICAL:', result.counts.critical);
  console.log('HIGH:', result.counts.high);
  console.log('MODERATE:', result.counts.moderate);
  console.log('LOW:', result.counts.low);
  console.log(result.passed
    ? 'QUALITY GATE: PASS — no HIGH/CRITICAL vulnerabilities'
    : 'QUALITY GATE: FAIL — HIGH/CRITICAL vulnerabilities found');
  return result.passed ? 0 : 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv[2] || 'reports/audit-report.json');
  } catch (error) {
    console.error('SCA ERROR:', error.message);
    process.exitCode = 2;
  }
}
module.exports = { evaluate };
