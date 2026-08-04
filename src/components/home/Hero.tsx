import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { MapRouteDivider } from '@/components/ui/SignatureArt';

const headline = 'Welcome to Neighbourhood';

export function Hero() {
  const navigate = useNavigate();
  const letters = headline.split('');

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-espresso text-cream">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        autoPlay
        muted
        loop
        playsInline
        poster="https://assets.mixkit.co/videos/43941/43941-thumb-720-0.jpg"
      >
        <source src="https://assets.mixkit.co/videos/43941/43941-720.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/30" />
      <div className="map-texture absolute inset-0 opacity-30 mix-blend-overlay" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-28 pt-40 sm:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-clay-soft">
          Church Street, Bengaluru — Est. 2019
        </p>

        <h1 className="flex flex-wrap font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
          {letters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.028, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={char === ' ' ? 'w-3 sm:w-5' : ''}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="max-w-lg font-display text-xl italic text-cream/80 sm:text-2xl"
        >
          Where every cup feels like home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <Button size="lg" onClick={() => navigate('/menu')}>Explore Menu</Button>
          <Button size="lg" variant="outline" className="border-cream/25 text-cream hover:border-clay-soft hover:text-clay-soft" onClick={() => navigate('/reservations')}>
            Reserve Table
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/60"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ChevronDown size={16} />
        </motion.span>
      </motion.div>

      <MapRouteDivider className="absolute -bottom-2 left-0 z-10 h-10 w-full text-cream/40" />
    </section>
  );
}
