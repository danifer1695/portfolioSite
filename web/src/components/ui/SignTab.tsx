import type { LucideIcon } from 'lucide-react';

//Section heading: a rule across the page, with a navy tab hanging from it. The page must load resumeFonts
export function SignTab({ icon: Icon, id, children }: { icon: LucideIcon; id?: string; children: React.ReactNode }) {
	return (
		<div className="border-t-3 border-rule">
			{/*Overpass sits high in its line, hence the uneven padding and the raised icon*/}
			<h2
				id={id}
				className="inline-flex items-center gap-[9px] bg-metroBlue pt-[11px] pr-[15px] pb-2 pl-3 font-resume-sign text-[17px]/none font-bold text-white"
			>
				<Icon aria-hidden="true" size={16} strokeWidth={4.5} className="-mt-[3px] shrink-0" />
				{children}
			</h2>
		</div>
	);
}
