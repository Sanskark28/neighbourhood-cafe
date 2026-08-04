import { Coffee, Leaf, Wifi, Sofa, Dog, TreePine } from 'lucide-react';
import { SectionHeading, RevealOnScroll } from '@/components/ui/Primitives';

const features = [
  { icon: Coffee, title: 'Fresh Beans', desc: 'Roasted in-house every week, never sitting on a shelf for long.' },
  { icon: Leaf, title: 'Organic Ingredients', desc: 'Locally sourced produce, dairy, and grains wherever we can find them.' },
  { icon: Wifi, title: 'Fast Wi-Fi', desc: 'Fibre-backed, no login walls — built for the work-from-café crowd.' },
  { icon: Sofa, title: 'Comfort Seating', desc: 'Deep chairs, low tables, corners built for staying a while.' },
  { icon: Dog, title: 'Pet Friendly', desc: 'Water bowls out front, treats behind the counter on request.' },
  { icon: TreePine, title: 'Outdoor Seating', desc: 'A shaded patio for the mornings you want the city, not the AC.' },
];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
      <SectionHeading
        eyebrow="Why the regulars stay"
        title="Built Like a Living Room, Run Like a Kitchen"
        align="center"
        description="Every detail — from the beans to the Wi-Fi — is chosen so you never have a reason to leave early."
      />

      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-card bg-ink/8 sm:grid-cols-2 lg:grid-cols-3 dark:bg-cream/10">
        {features.map(({ icon: Icon, title, desc }, i) => (
          <RevealOnScroll key={title} delay={i * 0.05} className="group relative bg-paper p-8 transition-colors hover:bg-cream dark:bg-espresso dark:hover:bg-espresso-soft">
            <Icon className="h-7 w-7 text-clay transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.75} />
            <h3 className="mt-5 font-display text-xl font-semibold text-ink dark:text-cream">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-cream/60">{desc}</p>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
