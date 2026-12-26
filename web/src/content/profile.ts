import { Text, TextList, tr, trList } from '@/i18n/i18n';
import { Locale } from '@/i18n/routings';
import { GalleryImage } from './media';

export type ProfileSource = {
	name: string;
	photo: Omit<GalleryImage, 'alt'>;
	location: Text;
	citizenship: Text; //not displayed yet, for the resume redesign
	initials: string;
	headline: Text;
	intro: Text; //home page, and the resume once redesigned
	about: TextList;
	skills: readonly string[];
	languages: TextList;
	description: Text;
	siteURL: string;
	email: string;
	phone: string;
	social: readonly { label: string; href: string }[];
};

export type Profile = Omit<ProfileSource, 'headline' | 'location' | 'citizenship' | 'intro' | 'about' | 'description' | 'languages'> & {
	headline: string;
	location: string;
	citizenship: string;
	intro: string;
	about: readonly string[];
	languages: readonly string[];
	description: string;
};

const profile = {
	name: 'Daniel Fernandez Martinez',
	photo: {
		src: '/images/profile/profil.png',
		width: 600,
		height: 600,
	},
	location: {
		en: 'Lille, France',
		fr: 'Lille, France',
	},
	citizenship: {
		en: 'EU citizen',
		fr: 'Citoyen de l’UE',
	},
	initials: 'DF',
	headline: {
		en: 'Full-Stack Software Developer',
		fr: 'Développement logiciel full-stack',
	},
	intro: {
		en: 'Sole full-time engineer at a fintech startup, responsible for engineering decisions and directing Codex agents. Built a published Chrome extension and a C++/OpenGL engine. Previously a game artist for nearly five years. French C1, English C2.',
		fr: 'Seul ingénieur à temps plein d’une startup fintech : choix techniques et pilotage d’agents Codex. Auteur d’une extension Chrome et d’un moteur C++/OpenGL. Près de cinq ans comme artiste de jeux vidéo. Français C1, anglais C2.',
	},
	about: {
		en: ['Currently based in Lille, France', '5 years of experience in game development'],
		fr: ['Actuellement basé à Lille, France', '5 ans d’expérience dans le développement de jeux vidéo'],
	},
	skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'JavaScript', 'PostgreSQL', 'Java', 'C/C++', 'C#', 'Unity', 'OpenGL'],
	languages: {
		en: ['Spanish (native)', 'English (C2)', 'French (C1)', 'Japanese (B1)'],
		fr: ['Espagnol (langue maternelle)', 'anglais (C2)', 'français (C1)', 'japonais (B1)'],
	},
	description: {
		en: 'Software Developer. Portfolio, projects and contact.',
		fr: 'Développement logiciel. Portfolio, projets et contact.',
	},
	siteURL: 'https://danifer.dev',
	email: 'danifer1695@gmail.com',
	phone: '+33 7 59 60 55 01',
	social: [
		{ label: 'Portfolio', href: 'https://danifer.dev' },
		{ label: 'GitHub', href: 'https://github.com/danifer1695' },
		{ label: 'LinkedIn', href: 'https://linkedin.com/in/danifer1695' },
	],
} as const satisfies ProfileSource;

export function getProfile(locale: Locale): Profile {
	return {
		...profile,
		headline: tr(profile.headline, locale),
		intro: tr(profile.intro, locale),
		location: tr(profile.location, locale),
		citizenship: tr(profile.citizenship, locale),
		about: trList(profile.about, locale),
		languages: trList(profile.languages, locale),
		description: tr(profile.description, locale),
	};
}
