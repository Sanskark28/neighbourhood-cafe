import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

const variantClasses: Record<string, string> = {
  primary:
    'bg-espresso text-cream hover:bg-clay dark:bg-clay dark:hover:bg-clay-soft shadow-soft hover:shadow-lift',
  secondary: 'bg-sage text-white hover:bg-sage-soft shadow-soft hover:shadow-lift',
  outline:
    'border border-ink/20 text-ink hover:border-clay hover:text-clay dark:border-cream/25 dark:text-cream dark:hover:text-clay-soft',
  ghost: 'text-ink hover:bg-ink/5 dark:text-cream dark:hover:bg-cream/10',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[0.95rem]',
  lg: 'px-8 py-4 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', icon, iconPosition = 'right', className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50',
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {icon && iconPosition === 'left' && <span className="transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
      </button>
    );
  },
);

Button.displayName = 'Button';
