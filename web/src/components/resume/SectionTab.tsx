import { ArrowDown } from 'lucide-react';
import { HEADING_HEIGHT, TEXT_LEFT } from '@/lib/resume-rail';

//Section heading: a rule across the panel, with a blue tab hanging from it
export function SectionTab({ heading }: { heading: string }) {
	return (
		//the fixed height matters: the rail beside a heading is drawn by the row above it (an entry or the Skills block), which counts on this size
		<div className="mr-11 border-t-2 border-resume-blue" style={{ marginLeft: TEXT_LEFT, height: HEADING_HEIGHT }}>
			<h2 className="flex h-[21px] w-fit items-center gap-[7px] bg-resume-blue pr-[11px] pl-[9px] font-resume-sign text-[13.5px] font-bold text-white">
				<ArrowDown aria-hidden="true" size={14} strokeWidth={4} />
				{heading}
			</h2>
		</div>
	);
}
