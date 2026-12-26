import { CheckMessageLink } from '@/components/contact/CheckMessageLink';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactList } from '@/components/contact/ContactList';
import { SignTab } from '@/components/ui/SignTab';
import type { Metadata } from 'next';
import { ArrowDown } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { resumeFonts } from '@/app/fonts';
import { initLocale } from '@/i18n/locale';
import { getProfile } from '@/content/profile';
import { Suspense } from 'react';
import { alternatesFor } from '@/i18n/metadata';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
	const locale = await initLocale(params);
	const t = await getTranslations({ locale, namespace: 'pages.contact' });
	return {
		title: t('title'),
		alternates: alternatesFor('/contact', locale),
	};
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
	const locale = await initLocale(params);
	const profile = getProfile(locale);
	const t = await getTranslations({ locale, namespace: 'pages.contact' });

	return (
		<article
			className={`sign-page mx-auto my-[clamp(0px,3vw,36px)] w-full max-w-[860px] bg-panel font-resume-text font-medium ${resumeFonts}`}
		>
			<header className="bg-metroBlue px-[clamp(16px,5vw,48px)] py-[clamp(22px,3vw,30px)] text-white [--focus-ring:var(--accent)]">
				<h1 className="font-resume-name text-[clamp(27px,3.7vw,42px)]/[1.12] font-normal">{t('heading', { name: profile.name })}</h1>
				<p className="mt-[3px] text-[clamp(18px,2vw,21px)] font-bold text-accent">{profile.headline}</p>
				{/*useSearchParams needs a Suspense boundary in a static page, here and around the form*/}
				<Suspense fallback={null}>
					<CheckMessageLink skills={profile.skills} />
				</Suspense>
			</header>

			<div className="space-y-6.5 px-[clamp(16px,5vw,48px)] pt-[clamp(24px,3vw,32px)] pb-10">
				<section className="space-y-2">
					<SignTab icon={ArrowDown}>{t('direct')}</SignTab>
					<ContactList profile={profile} />
				</section>

				<Suspense fallback={null}>
					<ContactForm skills={profile.skills} email={profile.email} />
				</Suspense>
			</div>
		</article>
	);
}
