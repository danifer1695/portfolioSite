import { Fragment } from 'react';
import type { ResumeEntryView } from '@/content/resume-view';
import type { SkillLine } from '@/content/skill-lines';
import { BADGE_SIZE, HEADING_HEIGHT, STATION_Y, switchHeight, TEXT_LEFT } from '@/lib/resume-rail';
import { ExternalLink } from '../ui/externalLink';
import { RailSegment } from './RailSegment';
import { Station } from './Station';

type ResumeEntryProps = {
	entry: ResumeEntryView;
	skillLines: readonly SkillLine[];
	crossesHeading: boolean;
};

//One job, project or degree, with its station and its stretch of rail
export function ResumeEntry({ entry, skillLines, crossesHeading }: ResumeEntryProps) {
	const { rail } = entry;
	const spaceForSwitch = switchHeight(rail) - (crossesHeading ? HEADING_HEIGHT : 0);
	const place = entry.location ? `${entry.subtitle}, ${entry.location}` : entry.subtitle;

	return (
		<li
			//Padding, never margin, between rows: a margin would cut the lines.
			//As wide as the sheet, because the rail counts its positions from the sheet's edge
			className="relative break-inside-avoid pr-11 pb-3"
			//the switch must clear the station, even when the text is short
			style={{ paddingLeft: TEXT_LEFT, minHeight: STATION_Y + BADGE_SIZE / 2 + spaceForSwitch }}
		>
			<RailSegment row={rail} skillLines={skillLines} crossesHeading={crossesHeading} />
			<Station lanes={rail.lanes} stops={entry.stops} skillLines={skillLines} />

			<div className="flex min-h-[18px] items-baseline justify-between gap-4">
				<div className="font-medium">
					<h3 className="inline text-[14.5px] font-bold text-resume-blue">{entry.title}</h3>
					{` · ${place}`}
					{entry.links?.map((link) => (
						<Fragment key={link.href}>
							{' · '}
							<ExternalLink href={link.href} className="font-semibold text-[#0a5fa8] underline underline-offset-3">
								{link.label}
							</ExternalLink>
						</Fragment>
					))}
				</div>
				<p className="shrink-0 font-semibold text-resume-blue">{entry.period}</p>
			</div>
			{entry.tech && <p className="font-semibold text-[#4a5278]">{entry.tech.join(', ')}</p>}
			{entry.description && <p>{entry.description}</p>}
		</li>
	);
}
