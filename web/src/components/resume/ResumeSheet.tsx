import type { ResumeView } from '@/content/resume-view';
import { PANEL_LEFT, TEXT_LEFT } from '@/lib/resume-rail';
import { ResumeHeader } from './ResumeHeader';
import { ResumeSection } from './ResumeSection';
import { ResumeSkills } from './ResumeSkills';
import { SectionTab } from './SectionTab';

export function ResumeSheet({ view }: { view: ResumeView }) {
	const { skillLines } = view;

	return (
		//in print, the shadow fills the 1px that the sheet's min-height leaves free at the bottom of the page
		<article
			className="
				resume-sheet
				flex
				flex-col
				border-b-6
				border-resume-blue
				bg-[#eceef2]
				font-resume-text
				text-[12.5px]
				leading-[17px]
				text-[#1b2140]
				shadow-lg
				[print-color-adjust:exact]
				print:shadow-[0_1px_var(--resume-blue)]
			"
		>
			<ResumeHeader view={view} />

			<div className="relative isolate flex-1 pb-2">
				{/*White panel with cut corners. A separate element, because its clip-path would also cut the rail*/}
				<div
					className="
						absolute
						top-32
						right-0
						bottom-0
						-z-10
						bg-white
						[clip-path:polygon(0_58px,14px_44px,calc(100%-44px)_44px,100%_0,100%_100%,0_100%)]
					"
					style={{ left: PANEL_LEFT }}
				/>

				<ResumeSkills skillHeading={view.skillHeading} skillLines={skillLines} departure={view.departure} />
				{view.sections.map((section) => (
					<ResumeSection key={section.id} section={section} skillLines={skillLines} />
				))}
				<section>
					<SectionTab heading={view.languageHeading} />
					<p className="-mt-1 pr-11" style={{ paddingLeft: TEXT_LEFT }}>
						{view.languages.join(', ')}
					</p>
				</section>
			</div>
		</article>
	);
}
