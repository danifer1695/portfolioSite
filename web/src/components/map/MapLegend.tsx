import { Link } from '@/i18n/navigation';
import { type LineId, lineIds, lines } from '@/content/lines';
import { cn } from '@/lib/cn';
import { focusRing } from '@/lib/styles';
import { useTranslations } from 'next-intl';

const hoverLineColors: Record<LineId, string> = {
	professional: 'hover:bg-line-p hover:text-white',
	academics: 'hover:bg-line-a hover:text-white',
	technical: 'hover:bg-line-t hover:text-black',
};

export function MapLegend({
	isMuted,
	onActivate,
	onDeactivate,
}: {
	isMuted: (id: LineId) => boolean;
	onActivate: (id: LineId) => void;
	onDeactivate: () => void;
}) {
	const t = useTranslations();

	return (
		<section
			aria-labelledby="legend-heading"
			className="w-full divide-y-2 overflow-hidden divide-border rounded-xl md:self-start shadow-xl"
		>
			{/*Legend title*/}
			<h2 id="legend-heading" className="text-2xl rounded-t-xl w-full py-4 text-white text-center font-semibold bg-metroBlue">
				{t('pages.home.legendTitle')}
			</h2>

			{/*Line Sections*/}
			<ul className="w-full flex flex-col md:flex-row md:divide-x-2 md:divide-border divide-solid">
				{lineIds.map((id) => (
					<li key={id} className="md:flex-1">
						<Link
							href={lines[id].href}
							onPointerEnter={() => onActivate(id)}
							onPointerLeave={onDeactivate}
							onFocus={() => onActivate(id)}
							onBlur={onDeactivate}
							className={cn(
								'flex-1 p-4 group flex items-center gap-3 motion-safe:transition-all bg-transparent dark:bg-muted-md/70',
								hoverLineColors[id],
								isMuted(id) && 'opacity-25',
								focusRing,
								'focus-visible:-outline-offset-4', //inside the link, so overflow does not hide it
								'hover:[--focus-ring:currentColor]', //the usual ring color could vanish into the line color
							)}
						>
							{/*Line Badge*/}
							<span
								className={cn(
									'flex size-10 items-center justify-center rounded-full font-bold',
									'group-hover:ring-2', //on hover the link turns the badge's color, so a ring in the text color keeps the badge visible
									lines[id].bgClass,
									lines[id].textClass,
								)}
							>
								{lines[id].code}
							</span>

							{/*Line Info*/}
							<span>
								<span className="block font-semibold">{t(`lines.${id}.name`)}</span>
								{/*<span className="block text-sm text-muted">{t(`lines.${id}.tagline`)}</span>*/}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
