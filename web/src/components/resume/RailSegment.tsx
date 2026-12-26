import type { SkillLine, SkillLineId } from '@/content/skill-lines';
import {
	HEADING_HEIGHT,
	laneX,
	LINE_WIDTH,
	OUTLINE_WIDTH,
	RAIL_LEFT,
	RAIL_WIDTH,
	STATION_Y,
	switchHeight,
	switchPath,
	type RailRow,
} from '@/lib/resume-rail';

type RailSegmentProps = {
	row: RailRow<SkillLineId>;
	skillLines: readonly SkillLine[];
	crossesHeading: boolean; //the next row is on the far side of a section heading
};

//The rail from the top of one row to the top of the next. Its parent must be 'relative' and as wide as the sheet.
//Text decides a row's height, so a straight part stretches to fill it and a fixed-height switch sits at the bottom
export function RailSegment({ row, skillLines, crossesHeading }: RailSegmentProps) {
	const { lanes, next } = row;
	const height = switchHeight(row);
	//in skillLines order, not lane order: where lines cross, the last one is on top
	const lines = skillLines.filter((line) => lanes.includes(line.id));

	return (
		<div
			aria-hidden="true"
			className="absolute top-0"
			style={{ left: RAIL_LEFT, width: RAIL_WIDTH, bottom: crossesHeading ? -HEADING_HEIGHT : 0 }}
		>
			{/*Straight part. SVGs clip by default, which would cut the outermost lines*/}
			<svg className="absolute top-0 w-full overflow-visible" style={{ height: `calc(100% - ${height}px)` }}>
				{lines.map((line) => {
					const x = laneX(lanes, line.id);
					const isLastStop = !next.includes(line.id);
					const ends = { x1: x, x2: x, y2: isLastStop ? STATION_Y : '100%' };
					return (
						<g key={line.id}>
							<line {...ends} y1={0} strokeWidth={OUTLINE_WIDTH} className="stroke-white" />
							{/*Starts 1px early, or the white edge would show through the seam with the row above*/}
							<line {...ends} y1={-1} strokeWidth={LINE_WIDTH} className={line.strokeClass} />
						</g>
					);
				})}
			</svg>

			{height > 0 && (
				<svg className="absolute bottom-0 w-full overflow-visible" style={{ height }}>
					{lines
						.filter((line) => next.includes(line.id))
						.map((line) => (
							<OutlinedPath
								key={line.id}
								d={switchPath(laneX(lanes, line.id), laneX(next, line.id), height)}
								strokeClass={line.strokeClass}
							/>
						))}
				</svg>
			)}
		</div>
	);
}

//One line, with the white edge that separates it from the lines it crosses.
//The square cap makes the color run past the white at both ends, or the white would show at the seams
export function OutlinedPath({ d, strokeClass }: { d: string; strokeClass: string }) {
	return (
		<g className="fill-none">
			<path d={d} strokeWidth={OUTLINE_WIDTH} className="stroke-white" />
			<path d={d} strokeWidth={LINE_WIDTH} strokeLinecap="square" className={strokeClass} />
		</g>
	);
}
