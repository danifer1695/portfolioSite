import { tr, trList, type Text, type TextList } from '@/i18n/i18n';
import type { GalleryImage } from './media';
import type { SkillLineId } from './skill-lines';
import { Locale } from '@/i18n/routings';

export type ProjectSource = {
	slug: string;
	title: Text;
	tagline: Text; //shown after the title on the CV, the line page and the home map card
	mapLabel?: Text;
	summary: TextList;
	summary_short: Text; //CV and home map card
	tech: readonly string[]; //CV, and subtitle on the line page
	year: string;
	featured: boolean;
	links?: readonly { label: Text; href: string }[];
	images?: GalleryImage[];
	highlights: TextList; //pills on the line page
	featResume: boolean; //true lists the entry on the CV. That page is full, so adding one usually means hiding another
	skillLines: readonly [SkillLineId, ...SkillLineId[]]; //lines that stop at this entry on the CV, at least one
	resumeOrder: number; //position on the CV, lowest first. Other pages sort by year
};

export type Project = Omit<ProjectSource, 'title' | 'tagline' | 'mapLabel' | 'summary' | 'summary_short' | 'links' | 'highlights'> & {
	title: string;
	tagline: string;
	mapLabel: string;
	summary: readonly string[];
	summary_short: string;
	links?: readonly { label: string; href: string }[];
	highlights: readonly string[];
};

const projects = [
	{
		slug: 'portfolio-site',
		title: {
			en: 'Portfolio Site',
			fr: 'Site portfolio',
		},
		tagline: {
			en: 'You are here',
			fr: 'Vous êtes ici',
		},
		mapLabel: {
			en: 'Portfolio Site',
			fr: 'Site portfolio',
		},
		summary: {
			en: [
				'This site was built from the ground up in search of a more creative way to showcase my abilities and background. Using the skills gained from my experience as a designer and developer, I put all the tools at my disposal hoping to make something unique that will catch your eye in an ocean of software development portfolio sites.',
			],
			fr: [
				"Ce site a été conçu de A à Z dans le but de trouver une manière plus créative de présenter mes compétences et mon parcours. En m'appuyant sur mon expérience en design et en développement, j'ai mis à profit tous les outils à ma disposition dans l'espoir de créer quelque chose d'unique, qui saura attirer votre regard dans l'océan des portfolios de développement logiciel.",
			],
		},
		summary_short: {
			en: 'This site was built from the ground up in search of a more creative way to showcase my abilities and background. Using the skills gained from my experience as a designer and developer, I put all the tools at my disposal hoping to make something unique that will catch your eye in an ocean of software development portfolio sites.',
			fr: "Ce site a été conçu de A à Z dans le but de trouver une manière plus créative de présenter mes compétences et mon parcours. En m'appuyant sur mon expérience en design et en développement, j'ai mis à profit tous les outils à ma disposition dans l'espoir de créer quelque chose d'unique, qui saura attirer votre regard dans l'océan des portfolios de développement logiciel.",
		},
		tech: ['Next.js', 'TypeScript', 'Tailwind', 'Hono', 'Cloudflare'],
		year: '2026',
		featured: true,
		links: [{ label: 'GitHub', href: 'https://github.com/danifer1695/portfolioSite' }],
		highlights: {
			en: ['Full-Stack development', 'Solo-Developed', 'AI-enhanced workflow'],
			fr: ['Développement Full-Stack', 'Développé en solo', 'Workflow assisté par IA'],
		},
		featResume: false,
		skillLines: ['web'],
		resumeOrder: 4,
	},
	{
		slug: 'shirabeyou',
		title: {
			en: 'Shirabeyou',
			fr: 'Shirabeyou',
		},
		tagline: {
			en: 'Manifest V3 Chrome extension for learning kanji',
			fr: 'Extension Chrome Manifest V3 pour apprendre les kanji',
		},
		mapLabel: {
			en: 'Shirabeyou',
			fr: 'Shirabeyou',
		},
		summary: {
			en: [
				'Developed solo end-to-end, this Manifest V3 Chromium extension is born out of my own needs as a Japanese learner. Its aim is to make kanji character learning as fluid an experience as possible, and it does that by enabling in-place lookup of any character the user might run into while browsing the web. All they need is to highlight a text containing one or more kanji characters and a small popup will emerge containing detailed information about them. ',
				"The user can then save the ones they want to learn, and revisit them in the app's main window. This extension also offers a Spaced Repetition learning system where the user is quizzed on their saved kanji, and the app will determine when to revisit them based on their level of mastery. On a more technical level, the app is comprised of the main Chromium client, but also a mobile companion app that is currently in the works. Back end is hosted on Railway, and uses PostgreSQL for user data storage and management.",
			],
			fr: [
				"Développée en solo de bout en bout, cette extension Chromium Manifest V3 est née de mes propres besoins dans l'apprentissage du japonais. Son objectif est de rendre l'apprentissage des kanji aussi fluide que possible, en permettant de consulter directement n'importe quel caractère rencontré en naviguant sur le web. Il suffit de surligner un texte contenant un ou plusieurs kanji pour qu'une petite fenêtre contextuelle apparaisse avec des informations détaillées à leur sujet. ",
				"L'utilisateur peut ensuite enregistrer ceux qu'il souhaite apprendre et les retrouver dans la fenêtre principale de l'application. L'extension propose également un système de répétition espacée : l'utilisateur est interrogé sur ses kanji enregistrés, et l'application détermine quand les lui proposer à nouveau en fonction de son niveau de maîtrise. Sur le plan technique, le projet comprend le client Chromium principal, ainsi qu'une application mobile compagnon actuellement en développement. Le back-end est hébergé sur Railway et utilise PostgreSQL pour le stockage et la gestion des données utilisateur.",
			],
		},
		summary_short: {
			en: 'Live on the Chrome Web Store, built solo. Highlight Japanese text on any page to look up and save kanji, then review them with spaced-repetition quizzes. Back end on Railway; React Native companion app (TypeScript) in progress.',
			fr: 'Disponible sur le Chrome Web Store, développée en solo. Surlignez du japonais pour consulter et enregistrer des kanji, puis révisez par répétition espacée. Back-end sur Railway ; application React Native (TypeScript) en cours.',
		},
		images: [
			{
				src: '/images/projects/shirabeyou/00.png',
				alt: 'Shirabeyou screenshot',
				width: 120,
				height: 80,
			},
			{
				src: '/images/projects/shirabeyou/01.png',
				alt: 'Shirabeyou screenshot',
				width: 120,
				height: 80,
			},
			{
				src: '/images/projects/shirabeyou/02.png',
				alt: 'Shirabeyou screenshot',
				width: 120,
				height: 80,
			},
			{
				src: '/images/projects/shirabeyou/03.png',
				alt: 'Shirabeyou screenshot',
				width: 120,
				height: 80,
			},
		],
		tech: ['JavaScript', 'HTML/CSS', 'Node.js', 'Express', 'PostgreSQL', 'Zod', 'Bcrypt', 'React Native', 'TypeScript'],
		year: '2026',
		featured: true,
		links: [
			{ label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/shirabeyou/nppdilhajmbaihgiannigcejnfegjnfn' },
			{ label: 'GitHub', href: 'https://github.com/danifer1695/kanji_extension' },
		],
		highlights: {
			en: ['Solo-Developed', 'Full-Stack development', 'Published on the Chrome Web Store'],
			fr: ['Développé en solo', 'Développement Full-Stack', 'Publié sur le Chrome Web Store'],
		},
		featResume: true,
		skillLines: ['web'],
		resumeOrder: 1,
	},
	{
		slug: 'snake',
		title: {
			en: 'Snake Arcade',
			fr: 'Snake Arcade',
		},
		tagline: {
			en: 'Team project, Concordia University',
			fr: 'Projet d’équipe, Concordia University',
		},
		mapLabel: {
			en: 'Snake Arcade',
			fr: 'Snake Arcade',
		},
		summary: {
			en: [
				'Developed as a group project during my time at Concordia, this is a rework of an outdated Java codebase, upgraded to comply with modern game design principles and efficient graphics logic. Game consists of a reinterpretation of the arcade classic \"Snake\" that incorporates local multiplayer leaderboards. Due to my professional background in video game design and development, I was put in charge of the project\'s game logic and graphics. Although at a much smaller scale, I used my experience working with game engines such as Unity and real-time graphics libraries like OpenGL to maximize performance, scalability, and user experience.',
			],
			fr: [
				"Développé en équipe dans le cadre de mes études à Concordia, ce projet est la refonte d'une base de code Java obsolète, modernisée pour respecter les principes actuels de game design et reposer sur une logique graphique performante. Le jeu est une réinterprétation du classique d'arcade « Snake » intégrant des classements multijoueurs en local. Compte tenu de mon parcours professionnel dans la conception et le développement de jeux vidéo, la logique de jeu et les graphismes du projet m'ont été confiés. Bien qu'à une échelle beaucoup plus modeste, j'ai mis à profit mon expérience des moteurs de jeu comme Unity et des bibliothèques graphiques temps réel comme OpenGL pour optimiser les performances, l'évolutivité et l'expérience utilisateur.",
			],
		},
		summary_short: {
			en: 'Reworked an outdated Java codebase into a modern arcade game with local leaderboards. Led game logic and graphics.',
			fr: 'Refonte d’un code Java obsolète en jeu d’arcade avec classements locaux. Responsable du gameplay et du rendu.',
		},
		images: [
			{
				src: '/images/projects/snake/00.png',
				alt: 'Shirabeyou screenshot',
				width: 49,
				height: 45,
			},
		],
		tech: ['Java', 'Swing', 'SQLite', 'Maven', 'Git'],
		year: '2026',
		featured: true,
		links: [
			{ label: { en: 'GitHub (team repo)', fr: 'GitHub (dépôt d’équipe)' }, href: 'https://github.com/lucienfradet/Snake_COMP_5541' },
		],
		highlights: {
			en: ['2D Graphics development', 'Game Design', 'Work with existing codebase', 'Team project'],
			fr: ['Développement graphique 2D', 'Game design', 'Travail sur une base de code existante', "Projet d'équipe"],
		},
		featResume: true,
		skillLines: ['cs', 'games'],
		resumeOrder: 3,
	},
	{
		slug: 'graphics',
		title: {
			en: 'Custom Graphics Engine',
			fr: 'Moteur graphique sur mesure',
		},
		tagline: {
			en: 'Real-time 3D renderer',
			fr: 'Rendu 3D temps réel',
		},
		mapLabel: {
			en: 'Graphics Engine',
			fr: 'Moteur graphique',
		},
		summary: {
			en: [
				'As a personal challenge and just for the pleasure of deepening my understanding of 3D graphics, I decided to work on a simple 3D engine built from the ground up. In the past I had had plenty of experience working with engines such as Blender or Maya as a user, so coming in I was already familiar with most of the technical concepts involved, and I knew first hand what kind of experience a savvy user will expect. So I put all that knowledge to use, and built this engine while I was studying at Concordia.',
			],
			fr: [
				"Par défi personnel, et simplement pour le plaisir d'approfondir ma compréhension du rendu 3D, j'ai décidé de développer un moteur 3D simple, conçu de A à Z. J'avais déjà beaucoup utilisé des logiciels comme Blender ou Maya ; je connaissais donc la plupart des concepts techniques en jeu, et je savais d'expérience à quoi s'attend un utilisateur averti. J'ai mis toutes ces connaissances à profit pour construire ce moteur pendant mes études à Concordia.",
			],
		},
		summary_short: {
			en: 'Self-taught, built from scratch: stencil-buffer outlining, directional, point and spot lights, and a custom shader class.',
			fr: 'Développé de zéro en autodidacte : contours par stencil buffer, trois types de lumières et classe de shaders.',
		},
		images: [
			{
				src: '/images/projects/opengl/00.webp',
				alt: 'Shirabeyou screenshot',
				width: 120,
				height: 80,
			},
			{
				src: '/images/projects/opengl/01.webp',
				alt: 'Shirabeyou screenshot',
				width: 120,
				height: 80,
			},
			{
				src: '/images/projects/opengl/02.webp',
				alt: 'Shirabeyou screenshot',
				width: 120,
				height: 80,
			},
		],
		tech: ['C++', 'OpenGL', 'GLSL', 'ImGui', 'RenderDoc', 'Git'],
		year: '2025',
		featured: true,
		links: [{ label: 'GitHub', href: 'https://github.com/danifer1695/3DEngine' }],
		highlights: {
			en: ['Graphics Programming', 'Shader Programming', 'Solo-Developed', 'Self-Taught'],
			fr: ['Programmation graphique', 'Programmation de shaders', 'Développé en solo', 'Autodidacte'],
		},
		featResume: true,
		skillLines: ['games'],
		resumeOrder: 2,
	},
] as const satisfies readonly ProjectSource[];

export function getProjects(locale: Locale): readonly Project[] {
	return [...projects]
		.sort((a, b) => b.year.localeCompare(a.year))
		.map((e) => ({
			...e,
			title: tr(e.title, locale),
			tagline: tr(e.tagline, locale),
			mapLabel: tr(e.mapLabel, locale),
			summary: trList(e.summary, locale),
			summary_short: tr(e.summary_short, locale),
			links: 'links' in e ? e.links.map((link) => ({ ...link, label: tr(link.label, locale) })) : undefined,
			highlights: trList(e.highlights, locale),
		}));
}
