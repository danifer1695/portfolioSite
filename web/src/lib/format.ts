//format(ui.footer.copyright, { year: 2026, name: profile.name })
//turns into
//'© 2026 Daniel Fernandez Martinez'
export function format(template: string, values: Record<string, string | number>) {
	return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}

//Transform '2026-09' into 'Sept 2026'
export function formatMonth(value: string, locale: string) {
	//separate month substring from the year substring
	const [year, month] = value.split('-').map(Number);

	//Intl.DateTimeFormat is the browser's and node's built-in formatter.
	//It will format the date differently depending on the locale
	return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1)));
}

//transform '2027-01-10' into 'January 10, 2027'
export function formatDay(value: string, locale: string) {
	const [year, month, day] = value.split('-').map(Number);
	const text = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, day)));
	//French writes "1er" for the first of a month, but Intl gives a plain "1"
	return locale === 'fr' ? text.replace(/^1 /, '1er ') : text;
}

//formats time periods.
//PresentLabel is a string saying 'Present', 'Presente', 'Maintenant'... changes depending on locale
export function formatPeriod(start: string, end: string | null, locale: string, presentLabel: string) {
	return `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : presentLabel}`;
}
