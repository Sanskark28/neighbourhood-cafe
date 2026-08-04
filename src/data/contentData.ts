import type { GalleryImage, Testimonial, TeamMember, Stat } from '@/types';

export const galleryImages: GalleryImage[] = [
  { id: 'g1', src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&q=80', caption: 'Morning light on the counter', span: 'tall', likes: 214 },
  { id: 'g2', src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=900&q=80', caption: 'Latte art, table six', span: 'normal', likes: 132 },
  { id: 'g3', src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80', caption: 'Beans in from Chikmagalur', span: 'wide', likes: 98 },
  { id: 'g4', src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=80', caption: 'Sunday regulars', span: 'normal', likes: 176 },
  { id: 'g5', src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=80', caption: 'The corner reading nook', span: 'tall', likes: 143 },
  { id: 'g6', src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=80', caption: 'Roast day', span: 'normal', likes: 201 },
  { id: 'g7', src: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900&q=80', caption: 'Golden hour on the patio', span: 'wide', likes: 254 },
  { id: 'g8', src: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=900&q=80', caption: 'Fresh from the oven', span: 'normal', likes: 87 },
  { id: 'g9', src: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=80', caption: 'Behind the bar', span: 'tall', likes: 165 },
];

export const testimonials: Testimonial[] = [
  { id: 'tm1', name: 'Ananya Rao', role: 'Regular since 2022', quote: "This is the only place in the neighbourhood where the barista remembers my order and my dog's name.", rating: 5, avatarSeed: 'ananya' },
  { id: 'tm2', name: 'Kiran Mehta', role: 'Freelance designer', quote: 'The pour-over here rivals anything I had in Melbourne. My unofficial office three days a week.', rating: 5, avatarSeed: 'kiran' },
  { id: 'tm3', name: 'Divya Shetty', role: 'Weekend regular', quote: 'The Basque cheesecake alone is worth the drive across town. Everything else is a bonus.', rating: 4, avatarSeed: 'divya' },
  { id: 'tm4', name: 'Rohan Verma', role: 'Book club host', quote: 'We moved our monthly book club here permanently. Quiet mornings, loud enough evenings.', rating: 5, avatarSeed: 'rohan' },
];

export const teamMembers: TeamMember[] = [
  { id: 'p1', name: 'Meera Iyer', role: 'Founder & Head Roaster', bio: 'Started Neighbourhood in 2019 with one roaster and a folding table. Still tastes every batch.', avatarSeed: 'meera' },
  { id: 'p2', name: 'Arjun Nair', role: 'Head Chef', bio: 'Trained in Lyon, cooks like his grandmother taught him in Kochi. Both are true.', avatarSeed: 'arjun' },
  { id: 'p3', name: 'Sara Fernandes', role: 'Bar Lead', bio: 'Three-time regional latte-art finalist. Will absolutely draw a rosetta in your matcha too.', avatarSeed: 'sara' },
  { id: 'p4', name: 'Vikram Das', role: 'Front of House', bio: 'Knows every regular by their order before they reach the counter.', avatarSeed: 'vikram' },
];

export const stats: Stat[] = [
  { label: 'Happy Customers', value: 48000, suffix: '+' },
  { label: 'Cups Served', value: 210000, suffix: '+' },
  { label: 'Years in the Neighbourhood', value: 6 },
  { label: 'Beans Roasted (kg/mo)', value: 850, suffix: 'kg' },
];
