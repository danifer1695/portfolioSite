import { PrintButton } from '@/components/resume/PrintButton';
import { ResumeScaler } from '@/components/resume/ResumeScaler';
import { ResumeSheet } from '@/components/resume/ResumeSheet';
import { Container } from '@/components/ui/container';
import { getResumeView } from '@/content/resume-view';
import { initLocale } from '@/i18n/locale';
import type { Metadata } from 'next';
import { Cabin, Hammersmith_One, Overpass } from 'next/font/google';
import { getTranslations } from 'next-intl/server';
import MessageBox from '@/components/ui/MessageBox';
import { alternatesFor } from '@/i18n/metadata';

//Loaded here and not in the layout, so that other pages don't download them. No preload for the same reason:
//the header's prefetched link to this page would preload them everywhere
const hammersmithOne = Hammersmith_One({ variable: '--font-hammersmith-one', subsets: ['latin'], weight: '400', preload: false });
const cabin = Cabin({ variable: '--font-cabin', subsets: ['latin'], preload: false });
const overpass = Overpass({ variable: '--font-overpass', subsets: ['latin'], weight: '700', preload: false });

export async function generateMetadata({ params }: PageProps<'/[locale]/resume'>): Promise<Metadata> {
	const locale = await initLocale(params);
	const t = await getTranslations({ locale, namespace: 'pages.resume' });
	return {
		title: t('title'),
		alternates: alternatesFor('/resume', locale),
	};
}

export default async function ResumePage({ params }: PageProps<'/[locale]/resume'>) {
	const locale = await initLocale(params);
	const t = await getTranslations();
	const view = await getResumeView(locale);

	return (
		<>
			<Container className="space-y-4 py-12 print:hidden">
				{/*Messages*/}
				<div className="flex flex-col space-y-2">
					{/*Warning message - WIP*/}
					<MessageBox type="warning">
						<p>{t('temp.wip')}</p>
					</MessageBox>
				</div>
			</Container>
			<Container className="print:max-w-none print:p-0">
				<div className={`relative ${hammersmithOne.variable} ${cabin.variable} ${overpass.variable}`}>
					<PrintButton label={t('pages.resume.print')} />
					<ResumeScaler>
						<ResumeSheet view={view} />
					</ResumeScaler>
				</div>
			</Container>
		</>
	);
}
