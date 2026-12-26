'use client';

import { ArrowDown, ArrowRight, Check, LoaderCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { fieldNames, fieldProblem, requiredFields, type FieldName, type RequiredField } from '@/lib/contact-form';
import { cn } from '@/lib/cn';
import { buildJourneyMessage, parseJourney } from '@/lib/journey';
import { focusRing } from '@/lib/styles';
import { Button } from '../ui/button';
import { SignTab } from '../ui/SignTab';
import { FormLine, LINE_GUTTER } from './FormLine';
import { FormStop } from './FormStop';
import { SentMessage } from './SentMessage';

type ErrorCode = 'invalid' | 'rate_limited' | 'generic';
type Status = 'idle' | 'sending' | 'sent' | ErrorCode;

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';
const emptyForm: Record<FieldName, string> = { name: '', email: '', company: '', message: '' };

export function ContactForm({ skills, email }: { skills: readonly string[]; email: string }) {
	const t = useTranslations('pages.contact');
	const tJourney = useTranslations('pages.contact.journey');
	const locale = useLocale();

	const journey = parseJourney(useSearchParams(), skills);
	const prefilledMessage = buildJourneyMessage(journey, tJourney, locale);
	const prefilled = prefilledMessage !== '';

	const [values, setValues] = useState({ ...emptyForm, company: journey.company, message: prefilledMessage });
	const [markedFields, setMarkedFields] = useState<readonly RequiredField[]>([]); //refused by the last attempt to send
	const [status, setStatus] = useState<Status>('idle');
	const sending = status === 'sending';
	//The status only changes at the next render. The ref changes at once, so a second submit before that is ignored too
	const isSending = useRef(false);
	//The message can be empty on a prefilled URL: after sending, the browser's Back button returns to it
	const ready = prefilled && values.message.trim() !== '';

	function changeField(field: FieldName, value: string) {
		setValues((current) => ({ ...current, [field]: value }));
		if (!fieldProblem(field, value)) setMarkedFields((current) => current.filter((marked) => marked !== field));
	}

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (isSending.current) return;
		const form = event.currentTarget;

		const wrongFields = requiredFields.filter((field) => fieldProblem(field, values[field]));
		if (wrongFields.length > 0) {
			//flushSync: the hint must be on the page before its field gets the focus, or screen readers miss it
			flushSync(() => {
				setMarkedFields(wrongFields);
				setStatus('idle');
			});
			document.getElementById(wrongFields[0])?.focus();
			return;
		}

		isSending.current = true;
		setStatus('sending');

		try {
			const res = await fetch(`${API_BASE}/api/contact`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				//From the form and not from 'values', because the honeypot field only exists in the page
				body: JSON.stringify(Object.fromEntries(new FormData(form))),
			});
			const data: { ok: boolean; error?: string } = await res.json();

			if (data.ok) {
				setStatus('sent');
				//The journey has been used: drop it from the URL, so that the page stops saying a message is ready
				window.history.replaceState(null, '', window.location.pathname);
			} else {
				setStatus(data.error === 'invalid' || data.error === 'rate_limited' ? data.error : 'generic');
			}
		} catch {
			setStatus('generic');
		} finally {
			isSending.current = false;
		}
	}

	function writeAnother() {
		flushSync(() => {
			setValues(emptyForm);
			setStatus('idle');
		});
		document.getElementById('name')?.focus();
	}

	const markedList = new Intl.ListFormat(locale).format(markedFields.map((field) => t(`form.parts.${field}`)));
	const failed = status === 'invalid' || status === 'rate_limited' || status === 'generic';

	return (
		//tabIndex: the banner's link moves the focus here
		<section id="form" tabIndex={-1} aria-labelledby="form-title" className="scroll-mt-4 outline-none">
			<div className="mb-[18px]">
				<SignTab id="form-title" icon={status === 'sent' ? Check : ArrowDown}>
					{status === 'sent' ? t('sent.title') : ready ? t('form.readyTitle') : t('form.title')}
				</SignTab>
			</div>

			{status === 'sent' ? (
				<SentMessage values={values} onAgain={writeAnother} />
			) : (
				<form onSubmit={handleSubmit} noValidate>
					{ready && <p className="-mt-1.5 mb-3.5 text-muted">{t('form.readyHint')}</p>}

					{/*--line-end: half of the Send button*/}
					<FormLine sending={sending} className="[--line-end:25px]">
						<ol>
							{fieldNames.map((field) => (
								<FormStop
									key={field}
									field={field}
									value={values[field]}
									marked={markedFields.some((marked) => marked === field)}
									readOnly={sending}
									messageRows={prefilled ? 8 : 6}
									onChange={(value) => changeField(field, value)}
								/>
							))}
						</ol>

						<div className={LINE_GUTTER}>
							{(markedFields.length > 0 || failed) && (
								<p
									role="alert"
									className="mb-5 rounded-sm border-2 border-current bg-error-bg px-3.5 py-[11px] font-semibold text-error-fg"
								>
									{failed ? (
										<>
											{t(`form.errors.${status}`)}{' '}
											<a
												href={`mailto:${email}`}
												className={cn('inline-block py-[3px] underline underline-offset-4 wrap-anywhere', focusRing)}
											>
												{email}
											</a>
										</>
									) : (
										t('form.errors.fields', { fields: markedList })
									)}
								</p>
							)}

							{/*aria-disabled and not disabled: a disabled button would lose the focus while sending*/}
							<Button
								type="submit"
								aria-disabled={sending}
								className="h-[50px] gap-2.5 px-[26px] text-lg font-bold aria-disabled:cursor-progress"
							>
								{sending ? t('form.sending') : t('form.submit')}
								{sending ? (
									<LoaderCircle aria-hidden="true" size={20} strokeWidth={3} className="order-first motion-safe:animate-spin" />
								) : (
									<ArrowRight aria-hidden="true" size={20} strokeWidth={3.5} />
								)}
							</Button>
						</div>
					</FormLine>

					<p className={cn('mt-2 text-muted', LINE_GUTTER)}>{t('form.destination')}</p>
					{/*Screen readers may not announce a change in the button's own text, so this repeats it*/}
					<p role="status" className="sr-only">
						{sending && t('form.sending')}
					</p>

					{/*Honeypot: hidden from people, trap bots*/}
					<div aria-hidden="true" className="absolute -left-[9999px]">
						<input name="website" tabIndex={-1} autoComplete="off" />
					</div>
				</form>
			)}
		</section>
	);
}
