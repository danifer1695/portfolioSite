import { Text, TextList, tr, trList } from '@/i18n/i18n';
import type { GalleryImage } from './media';
import { Locale } from '@/i18n/routings';

//Text type: strings that might need translation.
//plain strings: strings that are identical across languages

export type ProfessionalSource = {
	slug: string;
	role: Text;
	mapLabel?: Text;
	company: string;
	location: Text;
	start: string;
	end: string | null; //null means current position
	summary: TextList;
	summary_short?: Text; //short format description better suited for the resume
	images?: GalleryImage[];
	highlights: TextList;
	featResume: boolean;
};

//Page receives: version of ProfessionalSource with no Text or TextList types
export type Professional = Omit<ProfessionalSource, 'role' | 'mapLabel' | 'location' | 'summary' | 'summary_short' | 'highlights'> & {
	role: string;
	mapLabel?: string;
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
			en: 'Solo full-time developer at Diru, a web and mobile fintech startup. I build features end-to-end with e focus on security, proper testing, and AI-assisted workflows.',
			fr: 'Seul développeur à temps plein chez Diru, une startup fintech web et mobile. Je développe des fonctionnalités de bout en bout, en mettant l’accent sur la sécurité, des tests rigoureux et des workflows assistés par l’IA.',
		},

		highlights: {
			en: ['TypeScript', 'React', 'React Native', 'Node', 'Electron', 'Supabase', 'PostgreSQL', 'Clerk', 'Plaid', 'Codex'],
			fr: ['TypeScript', 'React', 'React Native', 'Node', 'Electron', 'Supabase', 'PostgreSQL', 'Clerk', 'Plaid', 'Codex'],
		},
		featResume: true,
	},
	{
		slug: 'readality', //becomes '/professional#readality'
		role: {
			en: 'Unity developer',
			fr: 'Développement Unity',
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
				"I joined the team as a Unity / C# developer, where I had to learn to develop using Meta's XR SDK on a large, existing codebase. I worked closely with the other programmers on the team, the art team, and the CEO to coordinate the implementation of new features. One of the features I was personally responsible for was the animation system for the virtual book's pages, which had the extra complication that the pages had to follow the user's hand as they flipped through them. Testing, debugging, and addressing user feedback were also a huge part of my work at Readality. For instance, some users pointed out that the book's UI was not very intuitive or responsive. After looking at how the system had been designed by previous team members, we found that the UI was using a combination of Meta's and Unity's own VR components, which caused conflicts in collision and event detection. Rewiring it to use only Unity's native controllers made the interface much smoother to handle.",
				'This was an incredibly rewarding experience, giving all interns a taste of what production work is like in the professional world. For me, it was the first time I contributed to a real production not as an artist, but as a programmer, which gave me a perspective I had not had before.',
			],
			fr: [
				"Au cours de mon avant-dernier semestre à Concordia, j'ai participé au programme Innovation Labs, qui vise à initier les étudiants à des concepts et à des stratégies pour sortir des sentiers battus et devenir des innovateurs accomplis dans leurs domaines respectifs.",
				"Dans ce cadre, j'ai effectué un stage au sein de l'une des startups incubées par le programme, Readality. Ce projet visait à enrichir la lecture de bandes dessinées grâce à la réalité virtuelle, en offrant à l'utilisateur la possibilité de s'immerger physiquement dans les univers qu'il lisait, à travers des environnements sur mesure, des objets à collectionner et même un mode multijoueur.",
				"J'ai rejoint l'équipe en tant que développeur Unity / C#, où j'ai dû apprendre à développer avec le Meta XR SDK sur une base de code existante et volumineuse. J'ai travaillé en étroite collaboration avec les autres programmeurs, l'équipe artistique et le CEO pour coordonner la mise en œuvre de nouvelles fonctionnalités. J'ai notamment été responsable du système d'animation des pages du livre virtuel, avec une difficulté supplémentaire - les pages devaient suivre la main de l'utilisateur lorsqu'il les tournait. Les tests, le débogage et la prise en compte des retours des utilisateurs ont également représenté une part importante de mon travail chez Readality. Par exemple, certains utilisateurs ont signalé que l'interface du livre manquait d'intuitivité et de réactivité. En examinant la conception du système par les anciens membres de l'équipe, nous avons découvert que l'interface combinait les composants VR de Meta et ceux de Unity, ce qui provoquait des conflits dans la détection des collisions et des événements. En la reconfigurant pour n'utiliser que les contrôleurs natifs de Unity, nous avons rendu l'interface beaucoup plus fluide.",
				"Cette expérience a été extrêmement enrichissante et a permis à tous les stagiaires de découvrir concrètement le travail en production dans le monde professionnel. Pour ma part, c'était la première fois que je contribuais à une véritable production non pas en tant qu'artiste, mais en tant que programmeur, ce qui m'a ouvert une perspective que je n'avais jamais eue auparavant.",
			],
		},
		summary_short: {
			en: "Onboarded onto a production Unity/C# codebase and shipped new features independently, using Meta's XR SDK without disrupting existing architecture. Collaborated with the development team to discuss the feasibility and implementation of bug fixes and new functionalities.",
			fr: "J'ai pris en main une base de code Unity/C# en production et livré en autonomie de nouvelles fonctionnalités avec le Meta XR SDK, sans perturber l'architecture existante. J'ai collaboré avec l'équipe de développement pour évaluer la faisabilité et la mise en œuvre de corrections de bugs et de nouvelles fonctionnalités.",
		},

		highlights: {
			en: ['Unity development', 'Development in C#'],
			fr: ['Développement Unity', 'Développement en C#'],
		},
		featResume: true,
	},
	{
		slug: 'freelance', //becomes '/professional#readality'
		role: {
			en: 'Freelance Full-Stack Development',
			fr: 'Développement Full-Stack en freelance',
		},
		mapLabel: {
			en: 'Freelance',
			fr: 'Freelance',
		}, //how it gets displayed on the map
		company: 'Self-Employed',
		location: {
			en: 'Lille, Hauts-de-France',
			fr: 'Lille, Hauts-de-France',
		},
		start: '2026-08',
		end: null,
		summary: {
			en: ['I plan, develop and integrate websites and services for a variety of clients'],
			fr: ['Je conçois, développe et intègre des sites et services web pour une clientèle variée'],
		},
		summary_short: {
			en: 'I manage end-to-end client engagements: requirement gathering, technical implementation and handoff. Specialized in development with TypeScript + Next.js / React on the front end and JavaScript + Node.js / Express in the back end.',
			fr: 'Je gère des missions client de bout en bout : recueil des besoins, mise en œuvre technique et livraison. Spécialité : développement front-end en TypeScript + Next.js / React et back-end en JavaScript + Node.js / Express.',
		},
		highlights: {
			en: ['Frontend', 'Backend', 'Migration', 'Agentic Development'],
			fr: ['Frontend', 'Backend', 'Migration', 'Développement agentique'],
		},
		featResume: false,
	},
	{
		slug: 'virtuos', //becomes '/professional#readality'
		role: {
			en: 'Concept Artist',
			fr: 'Concept Artist',
		},
		mapLabel: 'Virtuos', //how it gets displayed on the map
		company: 'Virtuos Montreal',
		location: {
			en: 'Montreal, QC',
			fr: 'Montréal, QC',
		},
		start: '2022-01',
		end: '2024-10',
		summary: {
			en: [
				'Worked with different clients to help them realize their vision by providing concept art for characters, environments, props and UI',
			],
			fr: [
				"J'ai collaboré avec différents clients pour les aider à concrétiser leur vision, en réalisant du concept art pour des personnages, des environnements, des accessoires et des interfaces utilisateur",
			],
		},
		summary_short: {
			en: 'Worked with different clients to help them realize their vision by providing concept art for characters, environments, props and UI',
			fr: "J'ai collaboré avec différents clients pour les aider à concrétiser leur vision, en réalisant du concept art pour des personnages, des environnements, des accessoires et des interfaces utilisateur",
		},
		highlights: {
			en: ['Production Design', 'Digital Painting', '3D Modeling', 'Illustration'],
			fr: ['Conception visuelle', 'Peinture numérique', 'Modélisation 3D', 'Illustration'],
		},
		featResume: true,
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
			en: 'Longueuil, QC',
			fr: 'Longueuil, QC',
		},
		start: '2020-01',
		end: '2022-01',
		summary: {
			en: [
				'Was part of the development team for the canceled \"Shadows of Valdora\" mobile-game project. I designed and developed 2D designs both as concepts and in-game assets, and helped steer the project\'s art direction.',
			],
			fr: [
				"Membre de l'équipe de développement du projet de jeu mobile « Shadows of Valdora », depuis annulé. J'ai conçu et réalisé des visuels 2D, aussi bien sous forme de concepts que d'assets intégrés au jeu, et j'ai contribué à orienter la direction artistique du projet.",
			],
		},
		summary_short: {
			en: 'Was part of the development team for the canceled \"Shadows of Valdora\" mobile-game project. I designed and developed 2D designs both as concepts and in-game assets, and helped steer the project\'s art direction.',
			fr: "Membre de l'équipe de développement du projet de jeu mobile « Shadows of Valdora », depuis annulé. J'ai conçu et réalisé des visuels 2D, aussi bien sous forme de concepts que d'assets intégrés au jeu, et j'ai contribué à orienter la direction artistique du projet.",
		},
		highlights: {
			en: ['Production Design', 'Digital Painting', 'UI', '2D Asset Production', 'Art Direction'],
			fr: ['Conception visuelle', 'Peinture numérique', 'UI', "Production d'assets 2D", 'Direction artistique'],
		},
		featResume: true,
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
			location: tr(e.location, locale),
			summary: trList(e.summary, locale),
			summary_short: e.summary_short && tr(e.summary_short, locale),
			highlights: trList(e.highlights, locale),
		}));
}
