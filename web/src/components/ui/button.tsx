import { cn } from '@/lib/cn';
import { focusRing } from '@/lib/styles';
import { Link } from '@/i18n/navigation';

const base = cn(
	'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium',
	//only display transitions when user hasnt asked the OS for reduced motion
	'motion-safe:transition-colors disabled:opacity-50',
	//keeping keyboard-only users in mind
	focusRing,
);

const variants = {
	primary: 'bg-accent text-black hover:bg-accent/90',
	secondary: 'border border-border hover:bg-metroBlue hover:text-white',
	ghost: 'hover:bg-metroBlue hover:text-white',
} as const;

//Base button component
type ButtonProps = React.ComponentProps<'button'> & { variant?: keyof typeof variants };

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
	return <button type="button" className={cn(base, variants[variant], className)} {...props} />;
}

//Link button component
export function LinkButton({
	variant = 'primary',
	bgClass,
	textClass,
	borderClass,
	href,
	target = '_self',
	className = '',
	children,
}: {
	variant?: keyof typeof variants;
	bgClass?: string;
	textClass?: string;
	borderClass?: string;
	href: React.ComponentProps<typeof Link>['href'];
	target?: '_self' | '_blank';
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<Link href={href} target={target} className={cn(base, variants[variant], textClass, borderClass, bgClass, className)}>
			{children}
		</Link>
	);
}
