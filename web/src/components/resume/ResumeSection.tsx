import type { ResumeSectionView } from '@/content/resume-view';
import type { SkillLine } from '@/content/skill-lines';
import { ResumeEntry } from './ResumeEntry';
import { SectionTab } from './SectionTab';

export function ResumeSection({ section, skillLines }: { section: ResumeSectionView; skillLines: readonly SkillLine[] }) {
	const lastEntry = section.entries.at(-1);

	return (
		<section>
			<SectionTab heading={section.heading} />
			<ol>
				{section.entries.map((entry) => (
					<ResumeEntry
						key={entry.id}
						entry={entry}
						skillLines={skillLines}
						//the last entry of the whole CV has no next row to reach
						crossesHeading={entry === lastEntry && entry.rail.next.length > 0}
					/>
				))}
			</ol>
		</section>
	);
}
