import { describe, expect, it } from 'vitest';
import { formatMonth, formatDay, formatPeriod } from './format';

describe('formatMonth', () => {
	it('reads YYY-MM in the right order', () => {
		expect(formatMonth('2025-09', 'en')).toBe('Sep 2025');
	});

	it('uses French month names', () => {
		expect(formatMonth('2025-09', 'fr')).toBe('sept. 2025');
	});
});

describe('formatPeriod', () => {
	it('uses the present label when end is null', () => {
		expect(formatPeriod('2026-08', null, 'en', 'Present')).toBe('Aug 2026 – Present');
	});

	it('joins both dates with an en dash', () => {
		expect(formatPeriod('2020-01', '2022-01', 'en', 'Present')).toBe('Jan 2020 – Jan 2022');
	});
});

describe('formatDay', () => {
	it('formats a full date per locale', () => {
		expect(formatDay('2027-01-10', 'en')).toBe('January 10, 2027');
		expect(formatDay('2027-01-10', 'fr')).toBe('10 janvier 2027');
	});

	it('uses the French ordinal for the first of a month only', () => {
		expect(formatDay('2027-03-01', 'fr')).toBe('1er mars 2027');
		expect(formatDay('2027-03-11', 'fr')).toBe('11 mars 2027');
		expect(formatDay('2027-03-01', 'en')).toBe('March 1, 2027');
	});
});
