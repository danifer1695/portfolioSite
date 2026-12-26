export const fieldNames = ['name', 'email', 'company', 'message'] as const;
export type FieldName = (typeof fieldNames)[number];
export const requiredFields = ['name', 'email', 'message'] as const satisfies readonly FieldName[];
export type RequiredField = (typeof requiredFields)[number];
export type FieldProblem = 'missing' | 'incompleteEmail' | 'shortMessage';

export const MIN_MESSAGE = 10;

//Same pattern as z.email() in the API, so that an address accepted here is not refused there.
//Test it on the raw value: the API does not trim the email, so it refuses spaces around it
const EMAIL = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;

//Mirrors contactSchema in api/src/contact.ts, which has the last word. The inputs' maxLength covers the upper limits
export function fieldProblem(field: FieldName, value: string): FieldProblem | null {
	const text = value.trim();
	if (field === 'company') return null;
	if (!text) return 'missing';
	if (field === 'email' && !EMAIL.test(value)) return 'incompleteEmail';
	if (field === 'message' && text.length < MIN_MESSAGE) return 'shortMessage';
	return null;
}

//An empty company is not a problem, but it is not filled in either
export function isFilledIn(field: FieldName, value: string) {
	return value.trim() !== '' && fieldProblem(field, value) === null;
}
