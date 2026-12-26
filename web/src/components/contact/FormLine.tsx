import { cn } from '@/lib/cn';

//Left space that keeps the content clear of the line and its dots
export const LINE_GUTTER = 'pl-[42px] sm:pl-12';

//The line behind the stops. It stops at the middle of whatever is at the bottom of this block:
//set --line-end to half that element's height
export function FormLine({ sending = false, className, children }: { sending?: boolean; className: string; children: React.ReactNode }) {
	return (
		<div className={cn('relative', className)}>
			<div aria-hidden="true" className="absolute top-[13px] bottom-(--line-end) left-2 w-2.5 overflow-hidden bg-route">
				{/*The pulse: a box as tall as the line, with only its top 6% painted. The line-pulse animation
				   (globals.css) starts it 6% too high, so that the painted part enters from above the line*/}
				{sending && (
					<div className="h-full animate-line-pulse bg-linear-to-b from-accent from-6% to-transparent to-6% motion-reduce:hidden" />
				)}
			</div>
			<div aria-hidden="true" className="absolute bottom-[calc(var(--line-end)-5px)] left-0 h-2.5 w-[26px] bg-route" />
			{children}
		</div>
	);
}
