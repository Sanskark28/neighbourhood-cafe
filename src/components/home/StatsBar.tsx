import { stats } from '@/data/contentData';
import { useCountUp } from '@/hooks/useCountUp';

function StatItem({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  const { ref, value: current } = useCountUp(value);
  return (
    <div ref={ref as any} className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
      <span className="font-display text-4xl font-semibold text-ink sm:text-5xl dark:text-cream">
        {current.toLocaleString('en-IN')}
        {suffix}
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft/70 dark:text-cream/50">{label}</span>
    </div>
  );
}

export function StatsBar() {
  return (
    <section className="border-y border-ink/8 bg-paper-dim/60 py-14 dark:border-cream/10 dark:bg-espresso-soft/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 sm:grid-cols-4 sm:px-10">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
