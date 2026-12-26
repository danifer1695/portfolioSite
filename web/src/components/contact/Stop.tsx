import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { LINE_GUTTER } from './FormLine';

export type StopState = 'empty' | 'valid' | 'wrong';

const active =
	'group-focus-within:size-[30px] group-focus-within:border-5 group-focus-within:border-foreground group-focus-within:bg-panel';
const dots: Record<StopState, string> = {
	empty: cn('size-[18px] bg-route', active),
	valid: cn('size-7 bg-route text-panel group-focus-within:text-foreground', active),
	wrong: 'size-[30px] border-4 border-error-fg bg-panel text-error-fg',
};

export function Stop({ state, children }: { state: StopState; children: React.ReactNode }) {
	return (
		<li className={cn('group relative pb-5', LINE_GUTTER)}>
			<span
				aria-hidden="true"
				className={cn('absolute top-[13px] left-[13px] grid -translate-1/2 place-items-center rounded-full', dots[state])}
			>
				{state === 'valid' && <Check size={16} strokeWidth={4.5} />}
				{state === 'wrong' && <span className="pt-[3px] font-resume-sign text-[17px]/none font-bold">!</span>}
			</span>
			{children}
		</li>
	);
}
