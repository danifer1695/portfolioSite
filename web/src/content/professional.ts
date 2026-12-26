import { Text, TextList, tr, trList } from '@/i18n/i18n';
import type { GalleryImage } from './media';
import type { SkillLineId } from './skill-lines';
import { Locale } from '@/i18n/routings';

//Text type: strings that might need translation.
//plain strings: strings that are identical across languages

export type ProfessionalSource = {
	slug: string;
	role: Text;
	mapLabel?: Text;
	company: Text;
	location: Text;
	start: string;
	end: string | null; //null means current position
	summary: TextList; //the first paragraph is also the CV and home map card text when there is no summary_short
	summary_short?: Text; //CV and home map card
	tech?: readonly string[]; //CV, and pills on the line page before highlights
	images?: GalleryImage[];
	highlights: TextList; //pills on the line page
	featResume: boolean; //true lists the entry on the CV. That page is full, so adding one usually means hiding another
	skillLines: readonly [SkillLineId, ...SkillLineId[]]; //lines that stop at this entry on the CV, at least one
};

//Page receives: version of ProfessionalSource with no Text or TextList types
export type Professional = Omit<
	ProfessionalSource,
	'role' | 'mapLabel' | 'company' | 'location' | 'summary' | 'summary_short' | 'highlights'
> & {
	role: string;
	mapLabel?: string;
	company: string;
	location: string;
	summary: readonly string[];
	summary_short?: string;
	highlights: readonly string[];
};

//=================NEEDS TRANSLATION=========================
//not exported, accessed through getProfessional()
const professional = [
	{
		slug: 'diru', //becomes '/professional#diru'
		role: {
			en: 'Software Engineer',
			fr: 'Développeur Logiciel',
		},
		mapLabel: 'Diru', //how it gets displayed on the map
		company: 'Diru',
		location: {
			en: 'Lille, France',
			fr: 'Lille, France',
		},
		start: '2026-09',
		end: null,
		summary: {
			en: [
				'As the only full-time engineer at Diru, a fintech building web and mobile applications, I work across the whole product alongside the CTO, and I am currently contributing to a major release.',
				'From a technical standpoint, Diru was conceived from the very beginning by the CEO with a fully AI-enhanced agentic development workflow in mind. AI agents and Codex are part of our daily development workflow, with every change going through tests and review. With the help of these tools, I turn requirements into complete workflows, from the interface to the database: shared logic across web and mobile, API endpoints, database migrations and automated tests, plus the follow-up compatibility and reliability work.',
				'Security also plays an integral part in my decision-making. In an environment handling sensitive financial data, I work on credential boundaries between clients and backend, configuration validation and redaction of sensitive values. For this reason, it is also imperative that the code-base remains reliable and easily maintainable, so my responsibilities also include tasks such as debugging asynchronous state issues, writing regression tests and browser journeys (Playwright), and refactoring shared architecture so new features can be added without rewriting existing code.',
				"To keep the development experience as smooth and seamless as possible, part of my job as a developer is to develop and maintain Diru's own development tools and CI workflows, and keeping onboarding documentation up to date.",
			],
			fr: [
				"En tant que seul ingénieur à temps plein chez Diru, une fintech qui développe des applications web et mobiles, je travaille sur l'ensemble du produit aux côtés du CTO et je contribue actuellement à une version majeure.",
				"Sur le plan technique, Diru a été pensée dès le départ par le CEO autour d'un workflow de développement agentique entièrement assisté par l'IA. Les agents d'IA et Codex font partie de notre quotidien, et chaque modification passe par des tests et une revue de code. Grâce à ces outils, je transforme les besoins en fonctionnalités complètes, de l'interface jusqu'à la base de données : logique partagée entre le web et le mobile, endpoints d'API, migrations de base de données et tests automatisés, ainsi que le travail de suivi en matière de compatibilité et de fiabilité.",
				"La sécurité occupe également une place centrale dans mes décisions. Dans un environnement qui traite des données financières sensibles, je travaille sur le cloisonnement des identifiants entre les clients et le backend, la validation de la configuration et le masquage des valeurs sensibles. C'est pourquoi il est tout aussi essentiel que la base de code reste fiable et facile à maintenir : mes responsabilités incluent donc le débogage de problèmes d'état asynchrone, l'écriture de tests de régression et de parcours navigateur (Playwright), ainsi que la refactorisation de l'architecture partagée afin de pouvoir ajouter de nouvelles fonctionnalités sans réécrire le code existant.",
				"Pour que l'expérience de développement reste aussi fluide que possible, une partie de mon travail consiste à développer et maintenir les outils de développement internes de Diru et les workflows de CI, ainsi qu'à tenir à jour la documentation d'onboarding.",
			],
		},
		summary_short: {
			en: 'Sole full-time engineer on a web and mobile fintech product, working with the CTO. Responsible for high-level design and engineering decisions; Codex writes the code under my direction, from UI to API and database migrations. Every change goes through automated tests, CI and review. Security work keeps client and back-end credentials separate.',
			fr: 'Seul ingénieur à temps plein sur un produit fintech web et mobile, aux côtés du CTO. Responsable de la conception et des choix techniques ; Codex écrit le code sous ma direction, de l’interface aux migrations de base de données. Tests automatisés, CI et revue pour chaque modification ; identifiants client et back-end séparés.',
		},

		tech: ['TypeScript', 'React', 'React Native', 'Node.js', 'Electron', 'Supabase', 'PostgreSQL', 'Plaid', 'Playwright', 'Codex'],
		highlights: [],
		featResume: true,
		skillLines: ['web'],
	},
	{
		slug: 'readality', //becomes '/professional#readality'
		role: {
			en: 'Unity Developer (paid internship)',
			fr: 'Développement Unity (stage rémunéré)',
		},
		mapLabel: 'Readality', //how it gets displayed on the map
		company: 'Readality',
		location: {
			en: 'Montreal, Canada',
			fr: 'Montréal, Canada',
		},
		start: '2026-01',
		end: '2026-07',
		summary: {
			en: [
				'During my second-to-last semester at Concordia, I took part in the Innovation Labs program, meant to introduce students to concepts and strategies that enable them to think outside the box and become successful innovators in their respective fields.',
				'Here, I interned at one of their incubated startups - Readality - a project that aimed to enhance the experience of reading comics through Virtual Reality, by offering the user the possibility to physically immerse themselves in the worlds they were reading about, through custom environments, collectibles, and even a multiplayer mode.',
				"I joined the team as a Unity / C# developer, where I had to learn to develop using Meta's XR SDK on a large, existing codebase. I worked closely with the other developer, the art team, and the CEO to coordinate the implementation of new features. One of the features I was personally responsible for was the animation system for the virtual book's pages, which had the extra complication that the pages had to follow the user's hand as they flipped through them. Testing, debugging, and addressing user feedback were also a huge part of my work at Readality. For instance, some users pointed out that the book's UI was not very intuitive or responsive. After looking at how the system had been designed by previous team members, we found that the UI was using a combination of Meta's and Unity's own VR components, which caused conflicts in collision and event detection. Rewiring it to use only Unity's native controllers made the interface much smoother to handle.",
				'This was an incredibly rewarding experience, giving all interns a taste of what production work is like in the professional world. For me, it was the first time I contributed to a real production not as an artist, but as a programmer, which gave me a perspective I had not had before.',
			],
			fr: [
				"Au cours de mon avant-dernier semestre à Concordia, j'ai participé au programme Innovation Labs, qui vise à initier les étudiants à des concepts et à des stratégies pour sortir des sentiers battus et devenir des innovateurs accomplis dans leurs domaines respectifs.",
				"Dans ce cadre, j'ai effectué un stage au sein de l'une des startups incubées par le programme, Readality. Ce projet visait à enrichir la lecture de bandes dessinées grâce à la réalité virtuelle, en offrant à l'utilisateur la possibilité de s'immerger physiquement dans les univers qu'il lisait, à travers des environnements sur mesure, des objets à collectionner et même un mode multijoueur.",
				"J'ai rejoint l'équipe en tant que développeur Unity / C#, où j'ai dû apprendre à développer avec le Meta XR SDK sur une base de code existante et volumineuse. J'ai travaillé en étroite collaboration avec l’autre développeur, l'équipe artistique et le CEO pour coordonner la mise en œuvre de nouvelles fonctionnalités. J'ai notamment été responsable du système d'animation des pages du livre virtuel, avec une difficulté supplémentaire - les pages devaient suivre la main de l'utilisateur lorsqu'il les tournait. Les tests, le débogage et la prise en compte des retours des utilisateurs ont également représenté une part importante de mon travail chez Readality. Par exemple, certains utilisateurs ont signalé que l'interface du livre manquait d'intuitivité et de réactivité. En examinant la conception du système par les anciens membres de l'équipe, nous avons découvert que l'interface combinait les composants VR de Meta et ceux de Unity, ce qui provoquait des conflits dans la détection des collisions et des événements. En la reconfigurant pour n'utiliser que les contrôleurs natifs de Unity, nous avons rendu l'interface beaucoup plus fluide.",
				"Cette expérience a été extrêmement enrichissante et a permis à tous les stagiaires de découvrir concrètement le travail en production dans le monde professionnel. Pour ma part, c'était la première fois que je contribuais à une véritable production non pas en tant qu'artiste, mais en tant que programmeur, ce qui m'a ouvert une perspective que je n'avais jamais eue auparavant.",
			],
		},
		summary_short: {
			en: 'One of two developers on a VR comic-reading app. Built the animation system that makes book pages follow the user’s hand, and resolved collision and event conflicts by moving the VR interface to Unity’s native controllers.',
			fr: 'L’un des deux développeurs d’une application de lecture de BD en VR. Création de l’animation des pages, qui suivent la main de l’utilisateur, et résolution de conflits de collision grâce aux contrôleurs natifs de Unity.',
		},

		tech: ['C#', 'Unity', 'Meta XR SDK'],
		highlights: [],
		featResume: true,
		skillLines: ['games'],
	},
	{
		slug: 'freelance', //becomes '/professional#readality'
		role: {
			en: 'Freelance Full-Stack Developer',
			fr: 'Développement full-stack en freelance',
		},
		mapLabel: {
			en: 'Freelance',
			fr: 'Freelance',
		}, //how it gets displayed on the map
		company: {
			en: 'Self-employed',
			fr: 'Indépendant',
		},
		location: {
			en: 'Lille, France',
			fr: 'Lille, France',
		},
		start: '2026-08',
		end: null,
		summary: {
			en: ['Plan, build and integrate websites and services for various clients, from requirements to handoff.'],
			fr: ['Conception, développement et intégration de sites et services web pour divers clients, du besoin à la livraison.'],
		},
		tech: ['TypeScript', 'Next.js', 'React', 'JavaScript', 'Node.js', 'Express'],
		highlights: {
			en: ['Frontend', 'Backend', 'Migration', 'Agentic Development'],
			fr: ['Frontend', 'Backend', 'Migration', 'Développement agentique'],
		},
		featResume: true,
		skillLines: ['web'],
	},
	{
		slug: 'virtuos', //becomes '/professional#readality'
		role: {
			en: 'Concept Artist',
			fr: 'Concept Artist',
		},
		mapLabel: 'Virtuos', //how it gets displayed on the map
		company: 'Virtuos',
		location: {
			en: 'Montreal, Canada',
			fr: 'Montréal, Canada',
		},
		start: '2022-01',
		end: '2024-10',
		summary: {
			en: ['Concept art for characters, environments, props and UI, for multiple game clients.'],
			fr: ['Concept art de personnages, d’environnements, d’accessoires et d’interfaces pour plusieurs clients du jeu vidéo.'],
		},
		highlights: {
			en: ['Production Design', 'Digital Painting', '3D Modeling', 'Illustration'],
			fr: ['Conception visuelle', 'Peinture numérique', 'Modélisation 3D', 'Illustration'],
		},
		featResume: true,
		skillLines: ['art'],
	},
	{
		slug: 'kabam', //becomes '/professional#readality'
		role: {
			en: '2D Artist',
			fr: 'Artiste 2D',
		},
		mapLabel: 'Kabam', //how it gets displayed on the map
		company: 'Kabam Montreal',
		location: {
			en: 'Longueuil, Canada',
			fr: 'Longueuil, Canada',
		},
		start: '2020-01',
		end: '2022-01',
		summary: {
			en: ['Concepts and in-game 2D assets for the mobile game “Shadows of Valdora” (cancelled).'],
			fr: ['Concepts et assets 2D intégrés au jeu mobile « Shadows of Valdora » (annulé).'],
		},
		highlights: {
			en: ['Production Design', 'Digital Painting', 'UI', '2D Asset Production', 'Art Direction'],
			fr: ['Conception visuelle', 'Peinture numérique', 'UI', "Production d'assets 2D", 'Direction artistique'],
		},
		featResume: true,
		skillLines: ['art'],
	},
	{
		slug: 'microsoft', //becomes '/professional#readality'
		role: {
			en: 'Localization QA',
			fr: 'QA localisation',
		},
		mapLabel: 'Microsoft',
		company: 'Microsoft',
		location: {
			en: 'Redmond, WA',
			fr: 'Redmond, WA',
		},
		start: '2018-03',
		end: '2018-05',
		summary: {
			en: [
				"For a few months, I worked as a Localization QA tester at Microsoft's Redmond campus. I helped localize a variety of Microsoft software from their website, technical documentation, to games like Gears of War. Unfortunately, work ran out a few months in and the entire team was laid off.",
			],
			fr: [
				"Pendant quelques mois, j'ai occupé un poste de QA localisation sur le campus de Microsoft à Redmond. J'ai participé à la localisation de nombreux produits Microsoft, de leur site web à leur documentation technique, en passant par des jeux comme Gears of War. Malheureusement, le travail s'est tari au bout de quelques mois et toute l'équipe a été licenciée.",
			],
		},
		summary_short: {
			en: "For a few months, I worked as a Localization QA tester at Microsoft's Redmond campus. I helped localize a variety of Microsoft software from their website, technical documentation, to games like Gears of War. Unfortunately, work ran out a few months in and the entire team was laid off.",
			fr: "Pendant quelques mois, j'ai occupé un poste de QA localisation sur le campus de Microsoft à Redmond. J'ai participé à la localisation de nombreux produits Microsoft, de leur site web à leur documentation technique, en passant par des jeux comme Gears of War. Malheureusement, le travail s'est tari au bout de quelques mois et toute l'équipe a été licenciée.",
		},

		highlights: {
			en: ['QA', 'Localization', 'Translation'],
			fr: ['QA', 'Localisation', 'Traduction'],
		},
		featResume: false,
		skillLines: ['web'], //localization QA fits none of the lines. Harmless while hidden from the CV
	},
	{
		slug: 'ta',
		role: {
			en: 'Teaching Assistant',
			fr: 'Assistanat pédagogique',
		},
		mapLabel: {
			en: 'TA',
			fr: 'Assistanat',
		},
		company: 'DigiPen Institute of Technology',
		location: {
			en: 'Redmond, WA',
			fr: 'Redmond, WA',
		},
		start: '2016-05',
		end: '2017-04',
		summary: {
			en: [
				'For a few semesters during my final years at DigiPen, I worked as a TA for the Concept Art course. Tasks included coordinating with the teacher and helping the students out with their projects, both during and outside class hours.',
			],
			fr: [
				"Pendant quelques semestres, au cours de mes dernières années à DigiPen, j'ai assuré l'assistanat pédagogique du cours de Concept Art. Mes missions consistaient à me coordonner avec l'enseignant et à accompagner les étudiants dans leurs projets, pendant et en dehors des heures de cours.",
			],
		},
		summary_short: {
			en: 'For a few semesters during my final years at DigiPen, I worked as a TA for the Concept Art course. Tasks included coordinating with the teacher and helping the students out with their projects, both during and outside class hours.',
			fr: "Pendant quelques semestres, au cours de mes dernières années à DigiPen, j'ai assuré l'assistanat pédagogique du cours de Concept Art. Mes missions consistaient à me coordonner avec l'enseignant et à accompagner les étudiants dans leurs projets, pendant et en dehors des heures de cours.",
		},

		highlights: {
			en: ['Teaching', 'Concept Art', 'Illustration'],
			fr: ['Enseignement', 'Concept Art', 'Illustration'],
		},
		featResume: false,
		skillLines: ['art'],
	},
] as const satisfies readonly ProfessionalSource[];

export function getProfessional(locale: Locale): readonly Professional[] {
	//Sort entries by date - newest first
	return [...professional]
		.sort((a, b) => b.start.localeCompare(a.start))
		.map((e) => ({
			...e,
			role: tr(e.role, locale),
			mapLabel: e.mapLabel && tr(e.mapLabel, locale),
			company: tr(e.company, locale),
			location: tr(e.location, locale),
			summary: trList(e.summary, locale),
			summary_short: 'summary_short' in e ? tr(e.summary_short, locale) : undefined,
			highlights: trList(e.highlights, locale),
		}));
}
