import { useNavigate } from 'react-router-dom';
import { menuItems } from '@/data/menuData';
import { SectionHeading, PriceTag, RatingStars, Badge } from '@/components/ui/Primitives';
import { RevealOnScroll } from '@/components/ui/Primitives';
import { useCart } from '@/context/CartContext';
import { Plus } from 'lucide-react';

export function PopularFood() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [hero, ...rest] = menuItems.filter((m) => ['lunch', 'breakfast', 'pizza'].includes(m.category)).slice(0, 4);

  return (
    <section className="bg-paper-dim/50 py-24 dark:bg-espresso-soft/30">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="From the kitchen"
          title="Popular Food, Made to Linger Over"
          description="Plates built for slow mornings and long lunches — nothing rushed, nothing pre-plated."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <RevealOnScroll className="group relative overflow-hidden rounded-card lg:col-span-2 lg:row-span-2">
            <img
              src={hero.image}
              alt={hero.name}
              className="h-full min-h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
              <div>
                <div className="mb-2 flex gap-1.5">
                  {hero.tags.map((t) => <Badge key={t} tone="clay">{t}</Badge>)}
                </div>
                <h3 className="font-display text-3xl font-semibold text-cream">{hero.name}</h3>
                <p className="mt-1 max-w-sm text-sm text-cream/70">{hero.description}</p>
                <div className="mt-3"><RatingStars rating={hero.rating} /></div>
              </div>
              <button
                onClick={() => addItem(hero)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-clay hover:text-white"
              >
                <Plus size={18} />
              </button>
            </div>
          </RevealOnScroll>

          {rest.map((item, i) => (
            <RevealOnScroll key={item.id} delay={0.1 * (i + 1)} className="group flex gap-4 rounded-card bg-cream p-4 shadow-soft dark:bg-espresso-soft">
              <img src={item.image} alt={item.name} className="h-24 w-24 shrink-0 rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="flex flex-1 flex-col justify-between py-0.5">
                <div>
                  <h4 className="font-display text-base font-semibold leading-tight text-ink dark:text-cream">{item.name}</h4>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-soft dark:text-cream/60">{item.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <PriceTag value={item.price} />
                  <button onClick={() => addItem(item)} className="grid h-7 w-7 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-clay hover:text-white dark:bg-cream/10 dark:text-cream">
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <button onClick={() => navigate('/menu')} className="mt-8 font-mono text-sm uppercase tracking-wider text-clay underline-offset-4 hover:underline">
          See full food menu &rarr;
        </button>
      </div>
    </section>
  );
}
