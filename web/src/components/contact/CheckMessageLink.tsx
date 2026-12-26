'use client';

import { ArrowDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/cn';
import { isEmptyJourney, parseJourney } from '@/lib/journey';
import { focusRing } from '@/lib/styles';

//Shown when the URL carries journey box values. The static build can't see the URL, hence a client component
export function CheckMessageLink({ skills }: { skills: readonly string[] }) {
	const t = useTranslations('pages.contact');
	if (isEmptyJourney(parseJourney(useSearchParams(), skills))) return null;

	return (
		//A plain anchor is enough: the browser scrolls to the form section and moves focus to it
		<a
			href="#form"
			className={cn('mt-3.5 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-accent px-5 font-bold text-black', focusRing)}
		>
			{t('checkMessage')}
			<ArrowDown aria-hidden="true" size={16} strokeWidth={4.5} className="shrink-0" />
		</a>
	);
}
