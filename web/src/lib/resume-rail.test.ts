import { describe, expect, it } from 'vitest';
import { buildRail, laneX, switchHeight, switchPath } from './resume-rail';

type Line = 'web' | 'games' | 'cs' | 'art';
const startLanes: Line[] = ['art', 'cs', 'games', 'web'];

//A worked example: the entries of the CV's original PDF design. A literal copy, so content edits don't break it
const stops: Line[][] = [
	['web'], //Diru
	['web'], //Freelance
	['games'], //Readality
	['art'], //Virtuos
	['art'], //Kabam
	['web'], //Shirabeyou
	['games'], //Graphics engine
	['cs', 'games'], //Snake
	['cs'], //Concordia
	['art'], //Syn Studio
	['art'], //DigiPen
];
const { departure, rows } = buildRail(stops, startLanes);

describe('buildRail', () => {
	it('gives the expected lanes for every row of the PDF', () => {
		expect(rows.map((row) => row.lanes)).toEqual([
			['art', 'cs', 'games', 'web'], //Diru
			['art', 'cs', 'games', 'web'], //Freelance
			['art', 'cs', 'web', 'games'], //Readality
			['cs', 'games', 'web', 'art'], //Virtuos
			['cs', 'games', 'web', 'art'], //Kabam
			['art', 'cs', 'games', 'web'], //Shirabeyou: last stop of web
			['art', 'cs', 'games'], //Graphics engine
			['art', 'cs', 'games'], //Snake: last stop of games
			['art', 'cs'], //Concordia: last stop of cs
			['art'], //Syn Studio
			['art'], //DigiPen
		]);
	});

	it('connects every row to the next one', () => {
		expect(departure.next).toEqual(rows[0].lanes);
		rows.slice(0, -1).forEach((row, i) => expect(row.next).toEqual(rows[i + 1].lanes));
		expect(rows.at(-1)?.next).toEqual([]);
	});

	it('gives the rightmost lanes to the lines that stop', () => {
		rows.forEach((row, i) => expect(row.lanes.slice(-stops[i].length).toSorted()).toEqual(stops[i].toSorted()));
	});

	it('drops a line after its last stop, and a line without stops everywhere', () => {
		const rail = buildRail([['web'], ['games'], ['games']], startLanes);
		expect(rail.departure.lanes).toEqual(['games', 'web']);
		expect(rail.rows.map((row) => row.lanes)).toEqual([['games', 'web'], ['games'], ['games']]);
	});

	it('changes lanes in the departure when the first stop is not on the innermost line', () => {
		const rail = buildRail([['games'], ['web']], startLanes);
		expect(rail.departure).toEqual({ lanes: ['games', 'web'], next: ['web', 'games'] });
	});

	it('copes with a CV without entries', () => {
		expect(buildRail([], startLanes)).toEqual({ departure: { lanes: [], next: [] }, rows: [] });
	});
});

describe('laneX', () => {
	const positions = (lanes: string[]) => lanes.map((id) => laneX(lanes, id));

	it('spreads the lanes out once one has ended, and keeps the platform in place', () => {
		expect(positions(['a', 'b', 'c', 'd'])).toEqual([0, 15, 30, 45]);
		expect(positions(['a', 'b', 'c'])).toEqual([0, 22.5, 45]);
		expect(positions(['a'])).toEqual([45]);
	});
});

describe('switchHeight', () => {
	it('is 0 when no continuing line moves', () => {
		expect(switchHeight({ lanes: ['art'], next: [] })).toBe(0);
		expect(switchHeight({ lanes: ['games', 'cs'], next: ['cs'] })).toBe(0);
	});

	it('leaves room for the widest move', () => {
		expect(switchHeight({ lanes: ['art', 'cs', 'games', 'web'], next: ['cs', 'games', 'web', 'art'] })).toBe(54);
	});
});

describe('switchPath', () => {
	it('goes from one lane to the other', () => {
		const path = switchPath(0, 45, 54);
		expect(path).toMatch(/^M0 -6 /);
		expect(path).toMatch(/ L45 60$/);
	});

	it('moves sideways at 45°, with rounded corners', () => {
		expect(switchPath(0, 45, 54)).toBe('M0 -6 L0 -0.5 Q0 4.5 3.536 8.036 L41.464 45.964 Q45 49.5 45 54.5 L45 60');
	});

	it('is a plain vertical when the line stays in its lane', () => {
		expect(switchPath(15, 15, 54)).toBe('M15 -6 L15 60');
	});
});
