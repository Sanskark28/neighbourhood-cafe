import clsx from 'clsx';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded-xl bg-ink/8 dark:bg-cream/10',
        className,
      )}
    />
  );
}

export function MenuCardSkeleton() {
  return (
    <div className="rounded-card bg-cream p-3 dark:bg-espresso-soft">
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="mt-4 h-4 w-3/4" />
      <Skeleton className="mt-2 h-3 w-1/2" />
    </div>
  );
}
