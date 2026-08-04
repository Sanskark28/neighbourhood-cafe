import { motion } from 'framer-motion';
import { Check, Package, Bike, Home as HomeIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { OrderStatus } from '@/types';

const stages: { id: OrderStatus; label: string; icon: typeof Check }[] = [
  { id: 'placed', label: 'Order Placed', icon: Check },
  { id: 'preparing', label: 'Preparing', icon: Package },
  { id: 'out-for-delivery', label: 'Out for Delivery', icon: Bike },
  { id: 'delivered', label: 'Delivered', icon: HomeIcon },
];

export function OrderTracking({ orderId }: { orderId: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= stages.length - 1) return;
    const t = setTimeout(() => setActiveIndex((i) => i + 1), 2600);
    return () => clearTimeout(t);
  }, [activeIndex]);

  return (
    <div className="rounded-card bg-cream p-8 shadow-soft dark:bg-espresso-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft/60 dark:text-cream/40">Order</p>
          <p className="font-display text-2xl font-semibold text-ink dark:text-cream">{orderId}</p>
        </div>
        <span className="rounded-full bg-sage/15 px-3 py-1 font-mono text-xs text-sage">
          {stages[activeIndex].label}
        </span>
      </div>

      <div className="relative mt-10 flex justify-between">
        <div className="absolute left-0 right-0 top-5 h-0.5 bg-ink/8 dark:bg-cream/10" />
        <motion.div
          className="absolute left-0 top-5 h-0.5 bg-clay"
          initial={{ width: '0%' }}
          animate={{ width: `${(activeIndex / (stages.length - 1)) * 100}%` }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
        {stages.map((stage, i) => {
          const Icon = stage.icon;
          const isDone = i <= activeIndex;
          return (
            <div key={stage.id} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div
                animate={{
                  scale: i === activeIndex ? [1, 1.1, 1] : 1,
                  backgroundColor: isDone ? 'var(--color-clay)' : undefined,
                }}
                transition={{ duration: 0.5, repeat: i === activeIndex ? Infinity : 0, repeatDelay: 1 }}
                className={`grid h-10 w-10 place-items-center rounded-full border-2 ${
                  isDone ? 'border-clay bg-clay text-white' : 'border-ink/15 bg-paper text-ink/30 dark:border-cream/20 dark:bg-espresso dark:text-cream/30'
                }`}
              >
                <Icon size={16} />
              </motion.div>
              <span className={`max-w-[70px] text-center text-[0.65rem] font-medium ${isDone ? 'text-ink dark:text-cream' : 'text-ink-soft/50 dark:text-cream/30'}`}>
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
