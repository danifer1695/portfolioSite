import type { SkillLine, SkillLineId } from '@/content/skill-lines';
import { cn } from '@/lib/cn';
import { laneX, RAIL_LEFT, STATION_Y } from '@/lib/resume-rail';

//Room the frame of a shared station takes around the centers of its outer badges
const FRAME_REACH = 15;

type StationProps = {
	lanes: readonly SkillLineId[]; //every line in the row, left to right
	stops: readonly SkillLineId[]; //the ones that stop here
	skillLines: readonly SkillLine[];
};

//One badge on every line that stops at this row. Several badges share a frame
export function Station({ lanes, stops, skillLines }: StationProps) {
	const badges = skillLines.filter((line) => stops.includes(line.id)).map((line) => ({ line, x: RAIL_LEFT + laneX(lanes, line.id) }));
	const left = Math.min(...badges.map((badge) => badge.x));
	const right = Math.max(...badges.map((badge) => badge.x));

	return (
		<div aria-hidden="true">
			{badges.length > 1 && (
				<span
					className="absolute h-7 -translate-y-1/2 rounded-lg border-2 border-[#111] bg-white"
					style={{ left: left - FRAME_REACH, width: right - left + 2 * FRAME_REACH, top: STATION_Y }}
				/>
			)}
			{badges.map(({ line, x }) => (
				<LetterBadge
					key={line.id}
					line={line}
					//with its ring, as large as BADGE_SIZE
					className="absolute size-[19px] -translate-1/2 rounded-sm text-[13.5px]/none ring-[1.5px]"
					style={{ left: x, top: STATION_Y }}
				/>
			))}
		</div>
	);
}

type LetterBadgeProps = { line: SkillLine; className?: string; style?: React.CSSProperties };

//The square with a line's letter, edged in white
export function LetterBadge({ line, className, style }: LetterBadgeProps) {
	return (
		<span
			className={cn(
				//the padding centers the letter: Overpass sits high in its line
				'flex items-center justify-center pt-[0.2em] font-resume-sign font-bold ring-white',
				line.bgClass,
				line.textClass,
				className,
			)}
			style={style}
		>
			{line.code}
		</span>
	);
}
