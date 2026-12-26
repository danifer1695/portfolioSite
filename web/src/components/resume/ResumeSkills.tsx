import type { ResumeView } from '@/content/resume-view';
import type { SkillLineId } from '@/content/skill-lines';
import { toRoundPathData } from '@/lib/map-geometry';
import { laneX, RAIL_LEFT } from '@/lib/resume-rail';
import { OutlinedPath, RailSegment } from './RailSegment';
import { LetterBadge } from './Station';

//Fixed positions in px, from the block's top left corner
const BLOCK_HEIGHT = 172;
const BADGE_Y = 96;
const ARC_BOTTOM = 106; //where the departure rail takes over
//Each arc runs 15px outside the previous one. Its cut corner grows by 15 * (2 - √2), which keeps them parallel
const INNER_ARC = { top: 63, cut: 16, radius: 14 };
const ARC_STEP = { top: -15, cut: 8.8, radius: 4 };

const columns: Record<SkillLineId, { badgeX: number; textWidth: number }> = {
	web: { badgeX: 135, textWidth: 175 },
	games: { badgeX: 349, textWidth: 103 },
	cs: { badgeX: 483, textWidth: 123 },
	art: { badgeX: 637, textWidth: 90 },
};

//From a line's badge, up and around to its lane. 'index' counts from the innermost arc
function arcPath(badgeX: number, laneEndX: number, index: number) {
	const top = INNER_ARC.top + index * ARC_STEP.top;
	const cut = INNER_ARC.cut + index * ARC_STEP.cut;
	const radius = INNER_ARC.radius + index * ARC_STEP.radius;
	const corner = (x: number, y: number) => ({ kind: 'corner' as const, x, y });
	return toRoundPathData(
		[corner(badgeX, BADGE_Y), corner(badgeX, top), corner(laneEndX + cut, top), corner(laneEndX, top + cut), corner(laneEndX, ARC_BOTTOM)],
		radius,
	);
}

type ResumeSkillsProps = Pick<ResumeView, 'skillHeading' | 'skillLines' | 'departure'>;

//The skills behind each line, and the arcs that lead the lines into the left margin
export function ResumeSkills({ skillHeading, skillLines, departure }: ResumeSkillsProps) {
	const { lanes } = departure;

	return (
		<section className="relative" style={{ height: BLOCK_HEIGHT }}>
			<div className="absolute inset-x-0 bottom-0" style={{ top: ARC_BOTTOM }}>
				<RailSegment row={departure} skillLines={skillLines} crossesHeading />
			</div>
			{/*Every line keeps its own arc height, even when others are missing: a lower arc could run into the heading*/}
			<svg aria-hidden="true" className="absolute inset-0 size-full">
				{skillLines
					.filter((line) => lanes.includes(line.id))
					.map((line) => (
						<OutlinedPath
							key={line.id}
							d={arcPath(columns[line.id].badgeX, RAIL_LEFT + laneX(lanes, line.id), skillLines.indexOf(line))}
							strokeClass={line.strokeClass}
						/>
					))}
			</svg>

			<h2 className="absolute top-[61px] left-38 flex h-[21px] items-center bg-resume-blue pr-[11px] pl-[9px] font-resume-sign text-[13.5px] font-bold text-white">
				{skillHeading}
			</h2>
			{skillLines.map((line) => {
				const { badgeX, textWidth } = columns[line.id];
				return (
					<div key={line.id} className="absolute" style={{ left: badgeX, top: BADGE_Y }}>
						<LetterBadge line={line} className="absolute size-[22px] -translate-1/2 rounded-sm text-base/none ring-[2.5px]" />
						<div className="absolute -top-[9px] left-[17px] text-xs leading-4" style={{ width: textWidth }}>
							<h3 className="text-[13.5px] leading-[17px] font-bold whitespace-nowrap text-resume-blue">{line.name}</h3>
							{/*No-break spaces keep every skill on one line*/}
							<p>{line.skills.map((skill) => skill.replaceAll(' ', '\u00a0')).join(', ')}</p>
						</div>
					</div>
				);
			})}
		</section>
	);
}
