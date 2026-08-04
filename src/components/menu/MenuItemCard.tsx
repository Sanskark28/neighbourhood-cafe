import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { MenuItem } from '@/types';
import { Badge, PriceTag, RatingStars } from '@/components/ui/Primitives';
import { useCart } from '@/context/CartContext';

const tagLabels: Record<string, string> = {
  bestseller: 'Bestseller',
  new: 'New',
  vegan: 'Vegan',
  spicy: 'Spicy',
  'house-special': 'House Special',
};

export function MenuItemCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const { addItem } = useCart();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-card bg-cream shadow-soft transition-shadow hover:shadow-lift dark:bg-espresso-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {item.tags.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {item.tags.slice(0, 2).map((t) => (
              <Badge key={t} tone={t === 'vegan' ? 'sage' : 'clay'}>{tagLabels[t]}</Badge>
            ))}
          </div>
        )}
        <button
          onClick={() => addItem(item)}
          aria-label={`Add ${item.name} to cart`}
          className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-cream text-ink opacity-0 shadow-lift transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-clay hover:text-white"
        >
          <Plus size={18} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight text-ink dark:text-cream">{item.name}</h3>
          <PriceTag value={item.price} />
        </div>
        <p className="line-clamp-2 text-sm text-ink-soft dark:text-cream/60">{item.description}</p>
        <div className="mt-auto pt-1">
          <RatingStars rating={item.rating} />
        </div>
      </div>
    </motion.article>
  );
}
