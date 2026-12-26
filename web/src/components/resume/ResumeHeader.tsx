import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { ResumeView } from '@/content/resume-view';
import { cn } from '@/lib/cn';
import { focusRing } from '@/lib/styles';

export function ResumeHeader({ view }: { view: ResumeView }) {
	const t = useTranslations('pages.home');

	return (
		<header className="relative h-31 bg-metroBlue text-white [--focus-ring:var(--accent)]">
			<Image
				src={view.photo.src}
				width={view.photo.width}
				height={view.photo.height}
				alt={t('photoAlt', { name: view.name })}
				className="absolute top-4 left-[31px] size-23 rounded-full border-5 border-[#111] bg-white p-1 outline-3 outline-white"
			/>

			<div className="absolute top-[5px] left-38 w-[420px]">
				<h1 className="font-resume-name text-[33px] leading-10 whitespace-nowrap">{view.name}</h1>
				<p className="text-[17px] leading-[21px] font-bold text-[#ffc91a]">{view.headline}</p>
				<p className="text-xs leading-4">{view.intro}</p>
			</div>

			<ul className="absolute top-[13px] left-[596px] font-medium">
				<li>{`${view.location} · ${view.citizenship}`}</li>
				{view.contacts.map((contact) => (
					<li key={contact.href}>
						<span className="sr-only">{contact.label}: </span>
						<a href={contact.href} className={cn('underline-offset-2 hover:underline', focusRing)}>
							{contact.text}
						</a>
					</li>
				))}
			</ul>
		</header>
	);
}
