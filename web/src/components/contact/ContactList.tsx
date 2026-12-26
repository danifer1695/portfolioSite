import { useTranslations } from 'next-intl';
import type { Profile } from '@/content/profile';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { focusRing } from '@/lib/styles';
import { ExternalLink } from '../ui/externalLink';
import { CopyButton } from './CopyButton';

const linkClass = cn(
	'flex min-h-11 items-center text-[17px] font-bold text-heading underline underline-offset-4 wrap-anywhere sm:text-[19px]',
	focusRing,
);

function Row({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<li className="flex items-center gap-x-2">
			<span className="w-20 shrink-0">{label}</span>
			{children}
		</li>
	);
}

export function ContactList({ profile }: { profile: Pick<Profile, 'email' | 'phone' | 'social'> }) {
	const t = useTranslations();
	const { email, phone } = profile;
	const linkedIn = profile.social.find((social) => social.label === 'LinkedIn');

	return (
		<ul>
			<Row label={t('pages.contact.emailLabel')}>
				<a id="contact-email" href={`mailto:${email}`} className={linkClass}>
					{email}
				</a>
				<CopyButton value={email} label={t('pages.contact.emailLabel')} targetId="contact-email" />
			</Row>
			<Row label={t('pages.contact.phoneLabel')}>
				<a id="contact-phone" href={`tel:${phone.replaceAll(' ', '')}`} className={linkClass}>
					{phone}
				</a>
				<CopyButton value={phone} label={t('pages.contact.phoneLabel')} targetId="contact-phone" />
			</Row>
			{linkedIn && (
				<Row label={linkedIn.label}>
					<ExternalLink href={linkedIn.href} className={linkClass}>
						{/*'/in/name' without the first slash*/}
						{new URL(linkedIn.href).pathname.slice(1)}
					</ExternalLink>
				</Row>
			)}
			<Row label={t('nav.resume')}>
				<Link href="/resume" className={linkClass}>
					{t('pages.contact.resumeNote')}
				</Link>
			</Row>
		</ul>
	);
}
