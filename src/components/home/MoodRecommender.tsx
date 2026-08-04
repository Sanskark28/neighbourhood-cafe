import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Plus } from 'lucide-react';
import { recommendForMood, pairingFor, type MoodTag } from '@/lib/aiRecommend';
import { SectionHeading, PriceTag, Badge } from '@/components/ui/Primitives';
import { useCart } from '@/context/CartContext';

const moods: { id: MoodTag; label: string; emoji: string }[] = [
  { id: 'sleepy', label: 'Running on empty', emoji: '\u{1F634}' },
  { id: 'cozy', label: 'Want something cozy', emoji: '\u2615' },
  { id: 'adventurous', label: 'Feeling adventurous', emoji: '\u{1F525}' },
  { id: 'light', label: 'Keep it light', emoji: '\u{1F343}' },
  { id: 'indulgent', label: 'Treat me today', emoji: '\u{1F370}' },
];

export function MoodRecommender() {
  const [mood, setMood] = useState<MoodTag>('cozy');
  const { addItem } = useCart();
  const picks = recommendForMood(mood, 3);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
      <div className="overflow-hidden rounded-card bg-gradient-to-br from-espresso to-espresso-soft p-8 text-cream sm:p-12">
        <div className="flex items-center gap-2 text-clay-soft">
          <Sparkles size={18} />
          <span className="font-mono text-xs uppercase tracking-[0.25em]">AI Recommendation</span>
        </div>
        <SectionHeading
          title="Tell us your mood, we'll pour accordingly"
          description="A quick, on-device recommender tuned on our menu — connect it to Claude for a truly personal read on your order history."
        />

        <div className="mt-8 flex flex-wrap gap-2.5">
          {moods.map((m) => (
            <button
              key={m.id}
              onClick={() => setMood(m.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                mood === m.id
                  ? 'border-clay bg-clay text-white'
                  : 'border-cream/20 text-cream/80 hover:border-cream/40'
              }`}
            >
              <span className="mr-1.5">{m.emoji}</span>
              {m.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mood}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {picks.map((item) => {
              const pairing = pairingFor(item);
              return (
                <div key={item.id} className="flex flex-col gap-3 rounded-2xl bg-cream/8 p-4 backdrop-blur-sm">
                  <img src={item.image} alt={item.name} className="h-32 w-full rounded-xl object-cover" />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-semibold">{item.name}</p>
                      {pairing && <p className="mt-0.5 text-xs text-cream/50">Pairs well with {pairing.name}</p>}
                    </div>
                    <PriceTag value={item.price} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {item.tags.slice(0, 1).map((t) => <Badge key={t} tone="clay">{t}</Badge>)}
                    </div>
                    <button
                      onClick={() => addItem(item)}
                      className="grid h-8 w-8 place-items-center rounded-full bg-clay text-white transition-colors hover:bg-clay-soft"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
