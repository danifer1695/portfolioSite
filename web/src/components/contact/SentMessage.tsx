import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';
import { fieldNames, type FieldName } from '@/lib/contact-form';
import { Button, LinkButton } from '../ui/button';
import { FormLine, LINE_GUTTER } from './FormLine';
import { Stop } from './Stop';

const action = 'min-h-11 px-[18px] text-base font-bold';

//Replaces the form after sending: what was sent, and a thank you at the end of the line
export function SentMessage({ values, onAgain }: { values: Record<FieldName, string>; onAgain: () => void }) {
	const t = useTranslations('pages.contact');
	const thanks = useRef<HTMLHeadingElement>(null);

	//Sending removed the form, and the focus with it. Moving it here also makes screen readers announce the result
	useEffect(() => thanks.current?.focus(), []);

	return (
		<>
			{/*--line-end: half of the heading's line height, 30px and then 40px*/}
			<FormLine className="[--line-end:15px] sm:[--line-end:20px]">
				<ol>
					{fieldNames
						.filter((field) => values[field].trim())
						.map((field) => (
							<Stop key={field} state="valid">
								<b className="text-heading">{t(`form.${field}`)}</b>
								<p className="line-clamp-2 wrap-anywhere text-muted">{values[field]}</p>
							</Stop>
						))}
				</ol>
				<h3
					ref={thanks}
					tabIndex={-1}
					className={cn(
						'font-resume-name text-[26px]/[30px] font-normal wrap-anywhere text-heading outline-none sm:text-[34px]/[40px]',
						LINE_GUTTER,
					)}
				>
					{t('sent.thanks', { name: values.name.trim().split(/\s+/)[0] })}
				</h3>
			</FormLine>
			<div className={cn('mt-2', LINE_GUTTER)}>
				<p>{t('sent.body')}</p>
				<div className="mt-5 flex flex-wrap gap-x-3 gap-y-2.5">
					<LinkButton href="/resume" className={action}>
						{t('sent.resume')}
					</LinkButton>
					<Button variant="secondary" onClick={onAgain} className={`border-2 border-current text-heading ${action}`}>
						{t('sent.again')}
					</Button>
				</div>
			</div>
		</>
	);
}
