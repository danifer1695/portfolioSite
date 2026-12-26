'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { focusRing } from '@/lib/styles';

//'label' names what is copied, for screen readers. 'targetId' is the element that shows the value
export function CopyButton({ value, label, targetId }: { value: string; label: string; targetId: string }) {
	const t = useTranslations('pages.contact');
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(false), 2000);
		return () => clearTimeout(timer);
	}, [copied]);

	async function copy() {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
		} catch {
			setCopied(false);
			//The browser refused, or has no clipboard: select the text, so that the visitor can copy it
			const target = document.getElementById(targetId);
			if (target) getSelection()?.selectAllChildren(target);
		}
	}

	return (
		<button
			type="button"
			onClick={copy}
			aria-live="polite"
			//after: makes the button easier to tap without making it look bigger
			className={cn(
				'relative min-h-9 shrink-0 cursor-pointer rounded-full border-2 border-current px-[9px] text-sm font-bold text-heading sm:ml-1.5 sm:px-3.5',
				'after:absolute after:-inset-1.5',
				focusRing,
			)}
		>
			{copied ? t('copied') : t('copy')}
			<span className="sr-only"> {label}</span>
		</button>
	);
}
