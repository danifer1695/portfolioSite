import { formatPeriod } from '@/lib/format';
import { buildRail, type RailRow } from '@/lib/resume-rail';
import type { LineId } from './lines';
import { getProfessional } from './professional';
import { getAcademic } from './academic';
import { getProjects } from './projects';
import type { Locale } from '@/i18n/routings';
import { getTranslations } from 'next-intl/server';
import { getProfile, type Profile } from './profile';
import { getSkillLines, skillLineIds, type SkillLine, type SkillLineId } from './skill-lines';

//A new site section must be added here to appear on the CV
const resumeSectionOrder = ['professional', 'technical', 'academics'] as const satisfies readonly LineId[];

export type ResumeEntryView = {
	id: string;
	title: string;
	subtitle: string;
	location?: string;
	period: string;
	tech?: readonly string[];
	description?: string;
	links?: readonly { label: string; href: string }[];
	skillLines: readonly SkillLineId[]; //lines that stop at this entry
	rail: RailRow<SkillLineId>; //every line that runs past it
};

//what the content files know about an entry. The rail also depends on the entries around it
type EntryContent = Omit<ResumeEntryView, 'rail'>;

export type ResumeContact = {
	label: string;
	text: string;
	href: string;
};

export type ResumeSectionView = {
	id: LineId;
	heading: string;
	entries: readonly ResumeEntryView[];
};

export type ResumeView = Pick<Profile, 'name' | 'photo' | 'headline' | 'intro' | 'location' | 'citizenship' | 'languages'> & {
	contacts: readonly ResumeContact[];
	skillHeading: string;
	skillLines: readonly SkillLine[];
	departure: RailRow<SkillLineId>; //rail between the Skills block and the first entry
	sections: readonly ResumeSectionView[];
	languageHeading: string;
};

//remove https and www to make links readable on paper
const displayURL = (href: string) => href.replace(/^https?:\/\/(www\.)?/, '');

export async function getResumeView(locale: Locale): Promise<ResumeView> {
	const t = await getTranslations({ locale });
	const present = t('common.present');
	const profile = getProfile(locale);

	//The rail must only see the entries that are shown, so hidden ones are dropped here
	const entriesByLine: Record<LineId, () => readonly EntryContent[]> = {
		professional: () =>
			getProfessional(locale)
				.filter((job) => job.featResume)
				.map((job) => ({
					id: job.slug,
					title: job.role,
					subtitle: job.company,
					location: job.location,
					period: formatPeriod(job.start, job.end, locale, present),
					tech: job.tech,
					description: job.summary_short ?? job.summary[0],
					skillLines: job.skillLines,
				})),
		academics: () =>
			getAcademic(locale)
				.filter((study) => study.featResume)
				.map((study) => ({
					id: study.slug,
					title: study.title,
					subtitle: study.institution,
					location: study.location,
					period: formatPeriod(study.start, study.end, locale, present),
					description: study.summary_short,
					skillLines: study.skillLines,
				})),
		technical: () =>
			getProjects(locale)
				.filter((proj) => proj.featResume)
				.toSorted((a, b) => a.resumeOrder - b.resumeOrder)
				.map((proj) => ({
					id: proj.slug,
					title: proj.title,
					subtitle: proj.tagline,
					period: proj.year,
					tech: proj.tech,
					description: proj.summary_short,
					links: proj.links,
					skillLines: proj.skillLines,
				})),
	};

	const sections = resumeSectionOrder
		.map((id) => ({ id, heading: t(`lines.${id}.name`), entries: entriesByLine[id]() }))
		.filter((section) => section.entries.length > 0);

	const allEntries = sections.flatMap((section) => section.entries);
	const { departure, rows } = buildRail(
		allEntries.map((entry) => entry.skillLines),
		skillLineIds.toReversed(), //the first line has the innermost arc, so it starts nearest the platform
	);

	return {
		name: profile.name,
		photo: profile.photo,
		headline: profile.headline,
		intro: profile.intro,
		location: profile.location,
		citizenship: profile.citizenship,
		contacts: [
			{ label: t('pages.contact.emailLabel'), text: profile.email, href: `mailto:${profile.email}` },
			{ label: t('pages.contact.phoneLabel'), text: profile.phone, href: `tel:${profile.phone.replaceAll(' ', '')}` },
			...profile.social.map((social) => ({ label: social.label, text: displayURL(social.href), href: social.href })),
		],
		skillHeading: t('pages.resume.skills'),
		skillLines: getSkillLines(locale),
		departure,
		sections: sections.map((section) => ({
			...section,
			entries: section.entries.map((entry) => ({ ...entry, rail: rows[allEntries.indexOf(entry)] })),
		})),
		languageHeading: t('pages.resume.languages'),
		languages: profile.languages,
	};
}
