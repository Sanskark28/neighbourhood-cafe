import { menuItems } from '@/data/menuData';
import type { MenuItem } from '@/types';

export type MoodTag = 'sleepy' | 'cozy' | 'adventurous' | 'light' | 'indulgent';

const moodToTags: Record<MoodTag, { categories: MenuItem['category'][]; tags: MenuItem['tags'] }> = {
  sleepy: { categories: ['coffee', 'cold-brew'], tags: ['bestseller'] },
  cozy: { categories: ['tea', 'desserts'], tags: ['house-special'] },
  adventurous: { categories: ['pizza', 'pasta'], tags: ['new', 'spicy'] },
  light: { categories: ['breakfast', 'sandwiches'], tags: ['vegan'] },
  indulgent: { categories: ['desserts', 'pizza'], tags: ['bestseller', 'house-special'] },
};

/**
 * Demo "AI Coffee & Food Recommendation" — deterministic, rule-based scoring so the
 * UI can be exercised without a live model. Wire this up to the Anthropic API
 * (see project README) by sending the mood + order history to Claude and asking
 * for a ranked list of menu item ids in JSON.
 */
export function recommendForMood(mood: MoodTag, count = 3): MenuItem[] {
  const pref = moodToTags[mood];
  const scored = menuItems.map((item) => {
    let score = item.rating;
    if (pref.categories.includes(item.category)) score += 2;
    if (item.tags.some((t) => pref.tags.includes(t))) score += 1.5;
    return { item, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((s) => s.item);
}

export function pairingFor(item: MenuItem): MenuItem | null {
  const pairCategory: Partial<Record<MenuItem['category'], MenuItem['category']>> = {
    coffee: 'desserts',
    'cold-brew': 'sandwiches',
    tea: 'desserts',
    pizza: 'cold-brew',
    pasta: 'coffee',
    breakfast: 'coffee',
    lunch: 'cold-brew',
    sandwiches: 'coffee',
    desserts: 'coffee',
  };
  const targetCategory = pairCategory[item.category];
  if (!targetCategory) return null;
  const candidates = menuItems.filter((m) => m.category === targetCategory && m.id !== item.id);
  return candidates.sort((a, b) => b.rating - a.rating)[0] ?? null;
}
