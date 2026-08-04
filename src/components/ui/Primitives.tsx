import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import clsx from 'clsx';

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.28em] text-clay">
      <span className="h-px w-6 bg-clay" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={clsx('flex flex-col gap-4', align === 'center' && 'items-center text-center')}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-balance font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl dark:text-cream">
        {title}
      </h2>
      {description && (
        <p className={clsx('max-w-xl text-base text-ink-soft dark:text-cream/70', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  );
}

export function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(rating) ? 'fill-clay text-clay' : 'fill-transparent text-ink/20 dark:text-cream/20'}
        />
      ))}
    </div>
  );
}

export function PriceTag({ value }: { value: number }) {
  return <span className="font-mono text-sm font-medium tracking-tight">₹{value}</span>;
}

export function Badge({ children, tone = 'clay' }: { children: ReactNode; tone?: 'clay' | 'sage' | 'ink' }) {
  const toneClasses = {
    clay: 'bg-clay/10 text-clay-deep dark:bg-clay/20 dark:text-clay-soft',
    sage: 'bg-sage/15 text-sage dark:bg-sage/20 dark:text-sage-soft',
    ink: 'bg-ink/8 text-ink-soft dark:bg-cream/10 dark:text-cream/80',
  };
  return (
    <span className={clsx('rounded-full px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider', toneClasses[tone])}>
      {children}
    </span>
  );
}

export function GlassCard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx('glass rounded-card', className)}>{children}</div>;
}

export function RevealOnScroll({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
