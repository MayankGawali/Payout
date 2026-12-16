(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.PayrollCore = factory();
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    const FIXED_HOURS = 14;
    const EXTENDED_RATE = 100;
    const MILLISECONDS_PER_HOUR = 1000 * 60 * 60;

    /**
     * Calculate total pay for a shift given worked hours and a base shift rate.
     */
    function calculatePay(hours, baseRate) {
        if (!Number.isFinite(hours) || hours < 0) {
            throw new RangeError('Worked hours must be a non-negative finite number.');
        }
        if (!Number.isFinite(baseRate) || baseRate < 0) {
            throw new RangeError('Base pay rate must be a non-negative finite number.');
        }

        let totalPay = baseRate;
        let extraHours = 0;
        let extraPay = 0;

        if (hours > FIXED_HOURS) {
            extraHours = hours - FIXED_HOURS;
            extraPay = extraHours * EXTENDED_RATE;
            totalPay += extraPay;
        }

        return { totalPay, extraHours, extraPay };
    }

    /**
     * Parse currency display text (e.g. "₹1,800") into a numeric amount.
     */
    function extractPay(text) {
        if (typeof text !== 'string') {
            return 0;
        }
        const cleaned = text.replace(/₹/g, '').replace(/,/g, '').trim();
        const parsed = parseFloat(cleaned);
        return Number.isFinite(parsed) ? parsed : 0;
    }

    /**
     * Format an HTML date input string ("YYYY-MM-DD") without UTC day shifting.
     */
    function formatDate(dateString) {
        if (typeof dateString !== 'string') {
            return '';
        }
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
        if (match) {
            const year = Number(match[1]);
            const monthIndex = Number(match[2]) - 1;
            const day = Number(match[3]);
            const localDate = new Date(year, monthIndex, day);
            if (!Number.isNaN(localDate.getTime())) {
                return localDate.toLocaleDateString('en-IN', {
                    month: 'short',
                    day: 'numeric'
                });
            }
        }

        const fallback = new Date(dateString);
        if (Number.isNaN(fallback.getTime())) {
            return '';
        }
        return fallback.toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric'
        });
    }

    /**
     * Compute shift duration rounded to the nearest 0.5 hours.
     * Returns null when inputs are incomplete or logout precedes login.
     */
    function calculateShiftHours(startDate, loginTime, endDate, logoutTime) {
        if (!startDate || !loginTime || !endDate || !logoutTime) {
            return null;
        }
        const loginDateTime = new Date(`${startDate}T${loginTime}:00`);
        const logoutDateTime = new Date(`${endDate}T${logoutTime}:00`);
        const durationMs = logoutDateTime.getTime() - loginDateTime.getTime();

        if (!Number.isFinite(durationMs) || durationMs < 0) {
            return null;
        }

        const totalHoursFloat = durationMs / MILLISECONDS_PER_HOUR;
        const hours = Math.round(totalHoursFloat * 2) / 2;
        return { hours, durationMs };
    }

    return {
        FIXED_HOURS,
        EXTENDED_RATE,
        MILLISECONDS_PER_HOUR,
        calculatePay,
        extractPay,
        formatDate,
        calculateShiftHours
    };
}));
