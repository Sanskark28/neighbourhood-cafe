import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = 'clay',
}: {
  label: string;
  value: string;
  delta?: number;
  icon: LucideIcon;
  tone?: 'clay' | 'sage';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft"
    >
      <div className="flex items-center justify-between">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone === 'clay' ? 'bg-clay/12 text-clay-deep dark:text-clay-soft' : 'bg-sage/15 text-sage'}`}>
          <Icon size={18} />
        </span>
        {delta !== undefined && (
          <span className={`flex items-center gap-1 font-mono text-xs ${delta >= 0 ? 'text-sage' : 'text-clay'}`}>
            {delta >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-3xl font-semibold text-ink dark:text-cream">{value}</p>
      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-soft/60 dark:text-cream/40">{label}</p>
    </motion.div>
  );
}
