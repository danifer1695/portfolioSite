import { Link } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/cn';
import { focusRing } from '@/lib/styles';
import type { NavItem } from '@/content/navigation';
import { NavLink } from './NavLink';
import { LocaleSwitcher } from './LocaleSwitcher';
import { getProfile } from '@/content/profile';
import { ThemeToggle } from './ThemeToggle';
import { LinkButton } from '../ui/button';

export function Header({ nav }: { nav: readonly NavItem[] }) {
	const t = useTranslations();
	const locale = useLocale();
	const profile = getProfile(locale);

	return (
		<header className="sticky top-0 z-50 text-white bg-metroBlue [--focus-ring:var(--accent)] print:hidden">
			<Container
				className="
				flex
				flex-wrap
				min-h-16
				items-center
				justify-between
				gap-x-6
				gap-y-2
				py-2
				lg:py-3
			"
			>
				{/*Personal logo - link to home page*/}
				<Link href="/" aria-label={t('nav.home')} className={cn('shrink-0', focusRing)}>
					<span
						className="
						flex
						size-12
						lg:size-18
						items-center
						justify-center
						text-xl
						lg:text-3xl
						rounded-full
						border-4
						lg:border-6
						border-white
						font-bold
					"
					>
						{profile.initials}
					</span>
				</Link>

				{/*Navigation items: a second row below lg, where they do not fit beside the controls*/}
				<nav aria-label="Main" className="order-last w-full lg:order-none lg:w-auto">
					<ul
						className="
						flex
						items-center
						justify-between
						gap-x-3
						lg:gap-x-5"
					>
						{nav.map((item) => (
							<li key={item.href}>
								<NavLink href={item.href} dotClass={item.dotClass}>
									{t(item.labelKey)}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>

				<div className="flex items-center gap-4">
					<LinkButton variant="primary" href="/resume">
						{t('pages.resume.title')}
					</LinkButton>
					<ThemeToggle />
					<LocaleSwitcher />
				</div>
			</Container>
		</header>
	);
}
