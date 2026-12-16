const test = require('node:test');
const assert = require('node:assert/strict');
const {
    FIXED_HOURS,
    EXTENDED_RATE,
    calculatePay,
    extractPay,
    formatDate,
    calculateShiftHours
} = require('../payroll-core');

test('calculatePay keeps base rate for shifts up to FIXED_HOURS', () => {
    assert.deepEqual(calculatePay(10, 1500), {
        totalPay: 1500,
        extraHours: 0,
        extraPay: 0
    });
    assert.deepEqual(calculatePay(FIXED_HOURS, 1800), {
        totalPay: 1800,
        extraHours: 0,
        extraPay: 0
    });
});

test('calculatePay adds overtime pay above FIXED_HOURS', () => {
    assert.deepEqual(calculatePay(16.5, 1500), {
        totalPay: 1500 + 2.5 * EXTENDED_RATE,
        extraHours: 2.5,
        extraPay: 250
    });
});

test('calculatePay rejects negative or non-finite inputs', () => {
    assert.throws(() => calculatePay(-1, 1000), RangeError);
    assert.throws(() => calculatePay(10, -500), RangeError);
});

test('extractPay parses formatted rupee strings safely', () => {
    assert.equal(extractPay('₹1,850'), 1850);
    assert.equal(extractPay('₹0'), 0);
    assert.equal(extractPay('invalid'), 0);
});

test('formatDate parses YYYY-MM-DD in local calendar date without shifting', () => {
    const formatted = formatDate('2026-03-01');
    assert.match(formatted, /Mar/);
    assert.match(formatted, /1\b/);
    assert.equal(formatDate(''), '');
});

test('calculateShiftHours rounds to nearest 0.5h and rejects negative duration', () => {
    const shift = calculateShiftHours('2026-03-01', '08:00', '2026-03-02', '00:20');
    assert.ok(shift);
    assert.equal(shift.hours, 16.5);

    assert.equal(calculateShiftHours('2026-03-02', '10:00', '2026-03-01', '09:00'), null);
    assert.equal(calculateShiftHours('', '08:00', '2026-03-01', '12:00'), null);
});
