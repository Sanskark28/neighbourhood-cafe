import type { MenuItem, MenuCategoryId } from '@/types';

export const menuCategories: { id: MenuCategoryId; label: string }[] = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'cold-brew', label: 'Cold Brew' },
  { id: 'tea', label: 'Tea' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'sandwiches', label: 'Sandwiches' },
  { id: 'pasta', label: 'Pasta' },
  { id: 'pizza', label: 'Pizza' },
];

// Placeholder imagery pulled from Unsplash for the demo build — swap for
// Cloudinary-hosted shots of the actual menu before shipping to production.
export const menuItems: MenuItem[] = [
  { id: 'c1', name: 'Neighbourhood Signature Pour-Over', category: 'coffee', price: 220, description: 'Single-origin Chikmagalur beans, brewed slow, tasting notes of jaggery and stone fruit.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80', tags: ['house-special', 'bestseller'], rating: 4.9 },
  { id: 'c2', name: 'Flat White', category: 'coffee', price: 190, description: 'Double ristretto shot under a thin layer of velvety micro-foam.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80', tags: ['bestseller'], rating: 4.8 },
  { id: 'c3', name: 'Cardamom Cortado', category: 'coffee', price: 210, description: 'Espresso cut with warm milk, finished with a whisper of Malabar cardamom.', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80', tags: ['house-special'], rating: 4.7 },
  { id: 'c4', name: 'Classic Cappuccino', category: 'coffee', price: 180, description: 'Equal parts espresso, steamed milk and foam, dusted with cocoa.', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80', tags: [], rating: 4.6 },
  { id: 'cb1', name: 'Nitro Cold Brew', category: 'cold-brew', price: 240, description: 'Eighteen-hour steeped brew, charged with nitrogen for a cascading pour.', image: 'https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=800&q=80', tags: ['bestseller', 'new'], rating: 4.9 },
  { id: 'cb2', name: 'Coconut Cold Brew', category: 'cold-brew', price: 230, description: 'Cold brew concentrate layered over coconut cream, no added sugar.', image: 'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=800&q=80', tags: ['vegan'], rating: 4.6 },
  { id: 't1', name: 'Kashmiri Kahwa', category: 'tea', price: 170, description: 'Green tea leaves, saffron threads, almond slivers and rose petals.', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80', tags: ['house-special'], rating: 4.7 },
  { id: 't2', name: 'Masala Chai', category: 'tea', price: 130, description: 'Slow-simmered with ginger, clove and cracked black pepper.', image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800&q=80', tags: ['bestseller'], rating: 4.8 },
  { id: 'd1', name: 'Burnt Basque Cheesecake', category: 'desserts', price: 260, description: 'Caramelised crust, molten centre, served with a espresso reduction.', image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&q=80', tags: ['bestseller'], rating: 4.9 },
  { id: 'd2', name: 'Dark Chocolate Tart', category: 'desserts', price: 240, description: '70% Valrhona ganache over a hazelnut praline base.', image: 'https://images.unsplash.com/photo-1541599468348-e96984315921?w=800&q=80', tags: [], rating: 4.7 },
  { id: 'b1', name: 'Sourdough Eggs Benedict', category: 'breakfast', price: 320, description: 'Poached eggs, hollandaise, smoked paprika, toasted neighbourhood sourdough.', image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80', tags: ['bestseller'], rating: 4.8 },
  { id: 'b2', name: 'Overnight Oats Bowl', category: 'breakfast', price: 260, description: 'Steel-cut oats, seasonal fruit, toasted seeds, honeycomb drizzle.', image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=800&q=80', tags: ['vegan', 'new'], rating: 4.6 },
  { id: 'l1', name: 'Grilled Halloumi Bowl', category: 'lunch', price: 340, description: 'Charred halloumi, quinoa, roasted vegetables, tahini dressing.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80', tags: ['vegan'], rating: 4.6 },
  { id: 'l2', name: 'Butter Chicken Bowl', category: 'lunch', price: 360, description: 'Slow-cooked butter chicken over jeera rice with pickled onions.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80', tags: ['house-special', 'spicy'], rating: 4.9 },
  { id: 's1', name: 'Smoked Chicken Ciabatta', category: 'sandwiches', price: 300, description: 'Applewood smoked chicken, aged cheddar, roasted pepper aioli.', image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=800&q=80', tags: ['bestseller'], rating: 4.7 },
  { id: 's2', name: 'Roasted Veg & Pesto Panini', category: 'sandwiches', price: 260, description: 'Zucchini, bell pepper, basil pesto, melted provolone.', image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=800&q=80', tags: ['vegan'], rating: 4.5 },
  { id: 'p1', name: 'Truffle Mushroom Tagliatelle', category: 'pasta', price: 380, description: 'Wild mushrooms, truffle oil, parmesan, fresh cracked pepper.', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80', tags: ['house-special'], rating: 4.8 },
  { id: 'p2', name: 'Classic Aglio e Olio', category: 'pasta', price: 300, description: 'Garlic-chilli olive oil, parsley, shaved parmesan, toasted breadcrumb.', image: 'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?w=800&q=80', tags: ['spicy'], rating: 4.6 },
  { id: 'pz1', name: 'Wood-Fired Margherita', category: 'pizza', price: 340, description: 'San Marzano tomato, fior di latte, Genovese basil.', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80', tags: ['bestseller'], rating: 4.8 },
  { id: 'pz2', name: 'Nduja & Honey Pizza', category: 'pizza', price: 400, description: 'Spicy nduja sausage, mozzarella, hot honey drizzle.', image: 'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=800&q=80', tags: ['new', 'spicy'], rating: 4.9 },
];
