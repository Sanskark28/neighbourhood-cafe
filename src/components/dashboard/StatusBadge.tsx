import clsx from 'clsx';

const toneMap: Record<string, string> = {
  placed: 'bg-ink/8 text-ink-soft dark:bg-cream/10 dark:text-cream/70',
  preparing: 'bg-gold/15 text-gold',
  'out-for-delivery': 'bg-clay/12 text-clay-deep dark:text-clay-soft',
  delivered: 'bg-sage/15 text-sage',
  cancelled: 'bg-red-500/10 text-red-500',
  confirmed: 'bg-sage/15 text-sage',
  pending: 'bg-gold/15 text-gold',
  active: 'bg-sage/15 text-sage',
  inactive: 'bg-ink/8 text-ink-soft dark:bg-cream/10 dark:text-cream/60',
};

const labelMap: Record<string, string> = {
  placed: 'Placed',
  preparing: 'Preparing',
  'out-for-delivery': 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  confirmed: 'Confirmed',
  pending: 'Pending',
  active: 'Active',
  inactive: 'Inactive',
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={clsx('inline-flex rounded-full px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide', toneMap[status] ?? toneMap.placed)}>
      {labelMap[status] ?? status}
    </span>
  );
}
