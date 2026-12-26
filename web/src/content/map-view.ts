import { toRoundPathData } from '@/lib/map-geometry';
import { getAcademic } from './academic';
import { lines, LineId } from './lines';
import { interchanges, mapGrid, linePaths, type LineStop, type LabelSide, type GridPoint } from './map';
import { getProfessional } from './professional';
import { getProjects } from './projects';
import { Locale } from '@/i18n/routings';
import { formatPeriod } from '@/lib/format';

export type MapStationView = {
	slug: string;
	x: number;
	y: number;
	labelSide: LabelSide;
	label: string;
	href: string;
	line: LineId;
};

export type MapLineView = {
	id: LineId;
	strokeClass: string;
	d: string;
	stations: readonly MapStationView[];
};

export type MapInterchangeView = {
	id: string;
	from: GridPoint;
	to: GridPoint;
	lines: readonly [LineId, LineId];
};

export type MapView = {
	grid: { width: number; height: number };
	lines: readonly MapLineView[];
	interchanges: readonly MapInterchangeView[];
	stops: Record<string, MapStopInfo>;
};

//Stop info to be displayed when hovering over a stop on the map
export type MapStopInfo = {
	slug: string;
	line: LineId;
	title: string;
	subtitle: string;
	period: string;
	summary: string;
};

//lookup table containing all label information for all lines
function buildMapLabels(locale: Locale): Record<string, string> {
	return Object.fromEntries([
		...getProfessional(locale).map((e) => [e.slug, e.mapLabel ?? e.company]), //default to company name if no label available
		...getAcademic(locale).map((e) => [e.slug, e.mapLabel ?? e.institution]), //default to institution name if no label is available
		...getProjects(locale).map((e) => [e.slug, e.mapLabel ?? e.title]), //default to project name if no label is available
	]);
}

function buildStopInfo(locale: Locale, present: string): Record<string, MapStopInfo> {
	const all: MapStopInfo[] = [
		...getProfessional(locale).map(
			(e) =>
				({
					slug: e.slug,
					line: 'professional',
					title: e.role,
					subtitle: e.company,
					period: formatPeriod(e.start, e.end, locale, present),
					summary: e.summary_short ?? e.summary[0],
				}) satisfies MapStopInfo,
		),
		...getAcademic(locale).map(
			(e) =>
				({
					slug: e.slug,
					line: 'academics',
					title: e.title,
					subtitle: e.institution,
					period: formatPeriod(e.start, e.end, locale, present),
					summary: e.summary_short ?? e.summary[0],
				}) satisfies MapStopInfo,
		),
		...getProjects(locale).map(
			(e) =>
				({
					slug: e.slug,
					line: 'technical',
					title: `${e.title} - ${e.tagline}`,
					subtitle: e.tech.join(', '),
					period: e.year,
					summary: e.summary_short,
				}) satisfies MapStopInfo,
		),
	];

	return Object.fromEntries(all.map((s) => [s.slug, s]));
}

export function getMapView(locale: Locale, present: string): MapView {
	const mapLabels = buildMapLabels(locale);

	const lineViews = linePaths.map((path) => ({
		id: path.id,
		strokeClass: lines[path.id].strokeClass,
		d: toRoundPathData(path.points, 0.15),
		stations: path.points
			.filter((p): p is LineStop => p.kind === 'stop')
			.map((stop) => ({
				slug: stop.slug,
				x: stop.x,
				y: stop.y,
				labelSide: stop.labelSide,
				label: mapLabels[stop.slug] ?? stop.slug,
				href: `/${locale}${lines[path.id].href}#${stop.slug}`, //page#id
				line: path.id,
			})),
	}));

	//create one big dictionary using all the stations
	const positionBySlug = new Map(lineViews.flatMap((l) => l.stations.map((s) => [s.slug, { x: s.x, y: s.y, line: s.line }] as const)));

	return {
		grid: mapGrid,
		lines: lineViews,
		interchanges: interchanges.map(([a, b]) => {
			const stopA = positionBySlug.get(a)!;
			const stopB = positionBySlug.get(b)!;

			return {
				id: `${a}--${b}`,
				from: stopA,
				to: stopB,
				lines: [stopA.line, stopB.line],
			};
		}),
		stops: buildStopInfo(locale, present),
	};
}
