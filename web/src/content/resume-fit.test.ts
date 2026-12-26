import { describe, expect, it } from 'vitest';
import { routing } from '@/i18n/routings';
import { getAcademic } from './academic';
import { getProfessional } from './professional';
import { getProjects } from './projects';

//The PDF's fullest lines hold about 120 characters, and its 14 lines of descriptions fill the page.
//The limit is 15 because one estimate rounds up, so English is already at the limit
const CHARS_PER_LINE = 120;
const MAX_LINES = 15;

//Same fallbacks as resume-view.ts
const getDescriptions = (locale: (typeof routing.locales)[number]) =>
	[
		...getProfessional(locale).map((job) => ({ ...job, description: job.summary_short ?? job.summary[0] })),
		...getAcademic(locale).map((study) => ({ ...study, description: study.summary_short ?? '' })),
		...getProjects(locale).map((project) => ({ ...project, description: project.summary_short })),
	].filter((entry) => entry.featResume);

//An early warning that ignores titles and tech lines. The print preview is the real check
describe('resume fits one page', () => {
	it.each(routing.locales)('%s descriptions stay within the line limit', (locale) => {
		const lines = getDescriptions(locale).map(({ slug, description }) => ({
			slug,
			count: Math.ceil(description.length / CHARS_PER_LINE),
		}));
		const total = lines.reduce((sum, { count }) => sum + count, 0);

		const perEntry = lines.map(({ slug, count }) => `${slug}: ${count}`).join(', ');
		const advice = 'shorten the text or hide an older entry, then check print preview; raise the limit only if it still fits one page';
		expect(total, `${perEntry}. To fix: ${advice}`).toBeLessThanOrEqual(MAX_LINES);
	});
});

describe('resumeOrder', () => {
	it('is unique, so that the order of projects is never a tie', () => {
		const orders = getProjects('en').map((project) => project.resumeOrder);
		expect(new Set(orders).size).toBe(orders.length);
	});
});
