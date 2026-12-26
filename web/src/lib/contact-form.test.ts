import { describe, expect, it } from 'vitest';
import { fieldProblem, isFilledIn } from './contact-form';

describe('fieldProblem', () => {
	it('requires a name, and spaces do not count', () => {
		expect(fieldProblem('name', '')).toBe('missing');
		expect(fieldProblem('name', '   ')).toBe('missing');
		expect(fieldProblem('name', 'Sam')).toBeNull();
	});

	it('requires a complete email', () => {
		expect(fieldProblem('email', '')).toBe('missing');
		for (const email of ['sam', 'sam@acme', 'sam@acme.', '@acme.com', 'sam lee@acme.com', 'sam..lee@acme.com']) {
			expect(fieldProblem('email', email), email).toBe('incompleteEmail');
		}
		for (const email of ['sam@acme.com', 'sam.lee+jobs@mail.acme.co.uk']) {
			expect(fieldProblem('email', email), email).toBeNull();
		}
	});

	it('requires 10 characters in the message, not counting the spaces around it', () => {
		expect(fieldProblem('message', ' \n ')).toBe('missing');
		expect(fieldProblem('message', '  123456789  ')).toBe('shortMessage');
		expect(fieldProblem('message', '1234567890')).toBeNull();
	});

	it('never complains about the company', () => {
		expect(fieldProblem('company', '')).toBeNull();
		expect(fieldProblem('company', 'Acme')).toBeNull();
	});
});

describe('isFilledIn', () => {
	it('is false for an empty optional field', () => {
		expect(isFilledIn('company', ' ')).toBe(false);
		expect(isFilledIn('company', 'Acme')).toBe(true);
	});

	it('is false for a value that would be refused', () => {
		expect(isFilledIn('email', 'sam@acme')).toBe(false);
		expect(isFilledIn('email', 'sam@acme.com')).toBe(true);
	});
});
