import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { menuItems, menuCategories } from '@/data/menuData';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { SectionHeading } from '@/components/ui/Primitives';
import type { MenuCategoryId } from '@/types';

type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'rating';

const sortOptions: { id: SortKey; label: string }[] = [
  { id: 'popular', label: 'Most Popular' },
  { id: 'rating', label: 'Top Rated' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('popular');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...menuItems];
    if (activeCategory !== 'all') list = list.filter((m) => m.category === activeCategory);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
    }
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => (b.tags.includes('bestseller') ? 1 : 0) - (a.tags.includes('bestseller') ? 1 : 0));
    }
    return list;
  }, [activeCategory, query, sort]);

  return (
    <div className="pt-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Nine categories, one kitchen"
          title="The Full Menu"
          description="Search, filter, and sort your way to the right plate — everything here is made fresh to order."
        />

        <div className="sticky top-24 z-20 mt-10 flex flex-col gap-4 rounded-card bg-cream/90 p-4 shadow-soft backdrop-blur-md sm:flex-row sm:items-center dark:bg-espresso-soft/90">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft dark:text-cream/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the menu…"
              className="w-full rounded-full border border-ink/10 bg-paper py-2.5 pl-11 pr-4 text-sm outline-none transition-colors focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-ink/10 bg-paper px-4 py-2.5 text-sm outline-none dark:border-cream/15 dark:bg-espresso dark:text-cream"
            >
              {sortOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
            <button
              onClick={() => setFiltersOpen((o) => !o)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/10 text-ink-soft hover:border-clay hover:text-clay sm:hidden dark:border-cream/15 dark:text-cream/60"
            >
              <SlidersHorizontal size={16} />
            </button>
          </div>
        </div>

        <div className={`mt-5 flex flex-wrap gap-2 ${filtersOpen ? 'flex' : 'hidden sm:flex'}`}>
          <button
            onClick={() => setActiveCategory('all')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === 'all' ? 'bg-clay text-white' : 'bg-ink/5 text-ink-soft hover:bg-ink/10 dark:bg-cream/10 dark:text-cream/70'
            }`}
          >
            All
          </button>
          {menuCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === c.id ? 'bg-clay text-white' : 'bg-ink/5 text-ink-soft hover:bg-ink/10 dark:bg-cream/10 dark:text-cream/70'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <motion.p layout className="mt-6 font-mono text-xs uppercase tracking-wider text-ink-soft/60 dark:text-cream/40">
          {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        </motion.p>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-24 text-center">
            <p className="font-display text-2xl text-ink dark:text-cream">Nothing matches that search.</p>
            <p className="text-sm text-ink-soft dark:text-cream/50">Try a different term or clear your filters.</p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => <MenuItemCard key={item.id} item={item} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
