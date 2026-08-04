import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CoffeeMark } from '@/components/ui/SignatureArt';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-paper dark:bg-espresso"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <CoffeeMark className="h-16 w-16 text-clay" />
            <div className="flex items-center gap-3">
              <span className="font-display text-lg tracking-wide text-ink dark:text-cream">Neighbourhood</span>
            </div>
            <div className="h-px w-24 overflow-hidden bg-ink/10 dark:bg-cream/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1, ease: 'easeInOut' }}
                className="h-full w-full bg-clay"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
