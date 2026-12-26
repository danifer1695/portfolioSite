import { tr, trList, type Text, type TextList } from '@/i18n/i18n';
import type { Locale } from '@/i18n/routings';

//The CV's colored lines. Each one stops at every entry that used its skills.
//Order matters: it sets the starting lanes (reversed) and which line is painted on top (the last).
//It must match the left-to-right order of the columns in ResumeSkills, or the arcs would cross.
//
//To add a skill line:
// 1. add its id and record here, and a color token in globals.css
// 2. give it a column in ResumeSkills, and move the others to make room
// 3. widen RAIL_WIDTH in lib/resume-rail.ts by 15px, the gap between lanes, and update its tests
// 4. add the id to the 'skillLines' of the entries that used it
export const skillLineIds = ['web', 'games', 'cs', 'art'] as const;
export type SkillLineId = (typeof skillLineIds)[number];

type SkillLineSource = {
	code: Text; //letter on the badges
	name: Text;
	skills: TextList;
	strokeClass: string;
	bgClass: string;
	textClass: string; //color of the letter
};

export type SkillLine = Omit<SkillLineSource, 'code' | 'name' | 'skills'> & {
	id: SkillLineId;
	code: string;
	name: string;
	skills: readonly string[];
};

const skillLines: Record<SkillLineId, SkillLineSource> = {
	web: {
		code: 'W',
		name: { en: 'Web & mobile', fr: 'Web et mobile' },
		skills: ['TypeScript', 'JavaScript', 'HTML/CSS', 'React', 'React Native', 'Next.js', 'Node.js', 'Express', 'PostgreSQL'],
		strokeClass: 'stroke-skill-web',
		bgClass: 'bg-skill-web',
		textClass: 'text-white',
	},
	games: {
		code: { en: 'G', fr: 'J' },
		name: { en: 'Games & 3D', fr: 'Jeux et 3D' },
		skills: ['C/C++', 'C#', 'Unity', 'OpenGL', 'GLSL', 'Meta XR SDK'],
		strokeClass: 'stroke-skill-games',
		bgClass: 'bg-skill-games',
		textClass: 'text-white',
	},
	cs: {
		code: { en: 'C', fr: 'I' },
		name: { en: 'Computer science', fr: 'Informatique' },
		skills: {
			en: ['Java', 'Python', 'SQL', 'Git', 'databases', 'operating systems'],
			fr: ['Java', 'Python', 'SQL', 'Git', 'bases de données', 'OS'],
		},
		strokeClass: 'stroke-skill-cs',
		bgClass: 'bg-skill-cs',
		textClass: 'text-white',
	},
	art: {
		code: 'A',
		name: { en: 'Art & design', fr: 'Art et design' },
		skills: {
			en: ['Concept art', 'UI art', '2D game assets'],
			fr: ['Concept art', 'UI', 'assets 2D'],
		},
		strokeClass: 'stroke-skill-art',
		bgClass: 'bg-skill-art',
		textClass: 'text-black',
	},
};

export function getSkillLines(locale: Locale): readonly SkillLine[] {
	return skillLineIds.map((id) => {
		const line = skillLines[id];
		return { ...line, id, code: tr(line.code, locale), name: tr(line.name, locale), skills: trList(line.skills, locale) };
	});
}
