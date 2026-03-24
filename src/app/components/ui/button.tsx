import type {AnchorHTMLAttributes, ReactNode} from 'react';
import {cn} from '@/app/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'text';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  withArrow?: boolean;
  children: ReactNode;
};

export function Button({
  href,
  variant = 'primary',
  withArrow = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-raices-clay/60 focus-visible:ring-offset-2 focus-visible:ring-offset-raices-canvas';

  const variants: Record<ButtonVariant, string> = {
    primary:
      'rounded-full border border-raices-soil bg-raices-soil px-5 py-3 text-raices-paper shadow-[0_16px_35px_rgba(97,74,57,0.12)] hover:-translate-y-0.5 hover:border-raices-bark hover:bg-raices-bark',
    secondary:
      'rounded-full border border-raices-line bg-raices-paper/80 px-5 py-3 text-raices-ink hover:-translate-y-0.5 hover:border-raices-soil/30 hover:bg-raices-sand/55',
    text:
      'border-b border-raices-ink/25 px-0 py-1 text-raices-ink hover:border-raices-soil hover:text-raices-soil'
  };

  return (
    <a href={href} className={cn(base, variants[variant], className)} {...props}>
      <span>{children}</span>
      {withArrow ? <span aria-hidden="true">→</span> : null}
    </a>
  );
}
