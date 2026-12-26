import { toRoundPathData } from './map-geometry';

//The rail is the bundle of skill lines that runs down the CV's left margin.
//Vocabulary:
// - skill line: a colored line. Unrelated to LineId in content/lines.ts, which means a section of the site
// - lane: one of the vertical tracks in the margin, counted left to right
// - platform: the rightmost lane, or lanes when several lines stop together. Stations sit there
// - switch: the piece of a row where lines change lanes

//Sizes in px, measured in the original PDF. Its page is as wide as the sheet
export const RAIL_LEFT = 45; //from the sheet's left edge to the leftmost lane
export const RAIL_WIDTH = 45; //from the leftmost lane to the platform
//The white panel and its text start right of the platform, so they follow when the rail gets wider
export const PANEL_LEFT = RAIL_LEFT + RAIL_WIDTH + 18;
export const TEXT_LEFT = PANEL_LEFT + 14;
export const LINE_WIDTH = 8;
export const OUTLINE_WIDTH = 11; //the white edge that separates lines where they cross
export const STATION_Y = 8.5; //from the row's top to the middle of its station
export const BADGE_SIZE = 22; //must match what Station draws: 19px plus a 1.5px white ring on each side
export const HEADING_HEIGHT = 30;

const WIDE_GAP = 22.5; //between lanes, when there is room
const SWITCH_MARGIN = 9; //room a switch needs besides its diagonal
const SWITCH_OVERLAP = 6; //how far a switch runs over the straight lines above and below
const SWITCH_RADIUS = 5;

//One row of the rail. 'lanes' holds line ids, left to right. 'next' is the following row's lanes ([] on the last row).
//A line in 'lanes' but not in 'next' ends at this row's station.
export type RailRow<Id extends string> = { lanes: readonly Id[]; next: readonly Id[] };

//Decides which lane every line uses in every row. Two rules:
// 1. Lines stopping at this row take the platform (the rightmost lanes).
// 2. A line leaving the platform steps left one lane at a time, and stops at the first line needed
//    later than itself. Going no further avoids needless crossings.
//Example, row 'readality': web leaves the platform to games. Its neighbour cs is needed later than web,
//so web stays put: [art, cs, games, web] becomes [art, cs, web, games].
export function buildRail<Id extends string>(stops: readonly (readonly Id[])[], startLanes: readonly Id[]) {
	//row of the line's next stop, counting from row 'from'. -1 if it has none left
	const nextStop = (id: Id, from: number) => stops.findIndex((stop, i) => i >= from && stop.includes(id));

	const lanesByRow: (readonly Id[])[] = [];
	let previous = startLanes;

	for (const [row, stop] of stops.entries()) {
		const live = previous.filter((id) => nextStop(id, row) !== -1); //drop lines past their last stop
		const stopping = live.filter((id) => stop.includes(id));
		//was at a station in the row above, but is not in this one (row 0 has no row above)
		const leaving = live.filter((id) => !stop.includes(id) && stops[row - 1]?.includes(id));
		const others = live.filter((id) => !stop.includes(id) && !leaving.includes(id));

		for (const id of leaving) {
			let slot = others.length;
			while (slot > 0 && nextStop(others[slot - 1], row) < nextStop(id, row)) slot--;
			others.splice(slot, 0, id);
		}

		previous = [...others, ...stopping];
		lanesByRow.push(previous);
	}

	const firstRow = lanesByRow[0] ?? [];
	return {
		//stretch between the Skills block and the first row. Lines with no stop at all are left out
		departure: { lanes: startLanes.filter((id) => firstRow.includes(id)), next: firstRow },
		rows: lanesByRow.map((lanes, i) => ({ lanes, next: lanesByRow[i + 1] ?? [] })),
	};
}

//Horizontal position of a line, in px from the leftmost lane. The platform never moves.
//With three lines or fewer there is room to spread out, so that two badges fit side by side
export function laneX(lanes: readonly string[], id: string): number {
	const gap = Math.min(WIDE_GAP, RAIL_WIDTH / (lanes.length - 1)); //a single line gives Infinity, so WIDE_GAP wins
	return RAIL_WIDTH - (lanes.length - 1 - lanes.indexOf(id)) * gap;
}

//Just enough height for the widest move to run at 45°, or 0 when every line goes straight on.
//Compares positions, not arrays: when a line ends, the others may or may not have to move
export function switchHeight({ lanes, next }: RailRow<string>): number {
	const moves = lanes.filter((id) => next.includes(id)).map((id) => Math.abs(laneX(next, id) - laneX(lanes, id)));
	const widest = Math.max(0, ...moves);
	return widest === 0 ? 0 : widest + SWITCH_MARGIN;
}

//SVG path of one line through a switch. It overlaps the straight lines at both ends,
//which hides the seams and leaves room for the curves
export function switchPath(fromX: number, toX: number, height: number): string {
	const corner = (x: number, y: number) => ({ kind: 'corner' as const, x, y });
	const start = corner(fromX, -SWITCH_OVERLAP);
	const end = corner(toX, height + SWITCH_OVERLAP);
	//two corners on the same spot would make toRoundPathData divide by zero
	if (fromX === toX) return toRoundPathData([start, end], SWITCH_RADIUS);

	const diagonal = Math.abs(toX - fromX); //at 45°, as tall as it is wide
	const diagonalTop = (height - diagonal) / 2;
	return toRoundPathData([start, corner(fromX, diagonalTop), corner(toX, diagonalTop + diagonal), end], SWITCH_RADIUS);
}
