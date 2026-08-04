import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { CoffeeMark, MapRouteDivider } from '@/components/ui/SignatureArt';

export function ReservationCTA() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-espresso py-28 text-cream">
      <MapRouteDivider className="absolute top-0 left-0 h-10 w-full text-cream/30" />
      <div className="map-texture absolute inset-0 opacity-20" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <CoffeeMark className="h-14 w-14 text-clay-soft" />
        </motion.div>
        <h2 className="text-balance font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Save your corner of the neighbourhood.
        </h2>
        <p className="max-w-md text-cream/70">
          Tables fill up quick after 6pm. Reserve ahead and we'll have your usual ready.
        </p>
        <Button size="lg" onClick={() => navigate('/reservations')}>Reserve a Table</Button>
      </div>
    </section>
  );
}
