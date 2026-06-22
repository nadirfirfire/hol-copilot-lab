import { describe, it, expect } from 'vitest';
import { formatPrice, calculateTotal, validateEmail } from './helpers';

describe('formatPrice', () => {
    it('formats a standard price as USD currency', () => {
        expect(formatPrice(29.99)).toBe('$29.99');
    });

    it('formats zero correctly', () => {
        expect(formatPrice(0)).toBe('$0.00');
    });

    it('adds a trailing zero to whole numbers', () => {
        expect(formatPrice(5)).toBe('$5.00');
    });

    it('adds thousands separators for large numbers', () => {
        expect(formatPrice(1234.5)).toBe('$1,234.50');
    });

    it('rounds to two decimal places', () => {
        expect(formatPrice(9.999)).toBe('$10.00');
    });
});

describe('calculateTotal', () => {
    it('returns 0 for an empty list', () => {
        expect(calculateTotal([])).toBe(0);
    });

    it('multiplies price by quantity for a single item', () => {
        expect(calculateTotal([{ price: 10, quantity: 3 }])).toBe(30);
    });

    it('sums the totals of multiple items', () => {
        const items = [
            { price: 2.5, quantity: 2 },
            { price: 4, quantity: 1 },
        ];
        expect(calculateTotal(items)).toBe(9);
    });

    it('treats a quantity of zero as contributing nothing', () => {
        expect(calculateTotal([{ price: 100, quantity: 0 }])).toBe(0);
    });
});

describe('validateEmail', () => {
    it('returns true for a valid email address', () => {
        expect(validateEmail('user@example.com')).toBe(true);
    });

    it('returns false when the @ symbol is missing', () => {
        expect(validateEmail('userexample.com')).toBe(false);
    });

    it('returns false when the domain is missing', () => {
        expect(validateEmail('user@')).toBe(false);
    });

    it('returns false when there is no top-level domain', () => {
        expect(validateEmail('user@example')).toBe(false);
    });

    it('returns false for an empty string', () => {
        expect(validateEmail('')).toBe(false);
    });

    it('returns false when the address contains spaces', () => {
        expect(validateEmail('user name@example.com')).toBe(false);
    });
});
