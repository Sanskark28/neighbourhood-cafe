import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { ReservationFormValues } from './ReservationForm';

export function ReservationConfirmation({
  values,
  onClose,
}: {
  values: ReservationFormValues | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {values && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-espresso/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 z-[90] w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-card bg-cream p-8 text-center shadow-lift dark:bg-espresso-soft"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-ink/40 hover:text-ink dark:text-cream/40">
              <X size={18} />
            </button>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 15 }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sage/15 text-sage"
            >
              <Check size={28} />
            </motion.div>
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink dark:text-cream">Table Reserved</h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-cream/60">
              We'll see you on <strong>{values.date}</strong> at <strong>{values.time}</strong> for {values.guests}{' '}
              {values.guests === 1 ? 'guest' : 'guests'}. A confirmation has been sent to {values.email}.
            </p>
            <Button className="mt-6 w-full justify-center" onClick={onClose}>Done</Button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
