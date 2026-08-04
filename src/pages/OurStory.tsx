import { motion } from 'framer-motion';
import { teamMembers } from '@/data/contentData';
import { SectionHeading, RevealOnScroll } from '@/components/ui/Primitives';
import { MapRouteDivider } from '@/components/ui/SignatureArt';
import { Compass, Heart } from 'lucide-react';

const timeline = [
  { year: '2019', text: 'Opened on Church Street with four tables and one second-hand roaster.' },
  { year: '2021', text: 'Started roasting our own beans in-house, sourced directly from Chikmagalur farms.' },
  { year: '2023', text: 'Added the kitchen — breakfast, lunch, and a slow Sunday brunch menu.' },
  { year: '2026', text: 'Still the same neighbourhood, now with a few more regulars than chairs.' },
];

export default function OurStory() {
  return (
    <div className="pt-32">
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
          <SectionHeading
            eyebrow="Since 2019"
            title="A Café Built Around Its Street, Not the Other Way Around"
            align="center"
            description="Neighbourhood started as a question: what if a café felt less like a stop, and more like a room in your own house?"
          />
        </div>
        <MapRouteDivider className="mx-auto mt-14 h-12 w-full max-w-4xl text-ink/40 dark:text-cream/30" />
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 sm:px-10">
        <div className="space-y-8">
          {timeline.map((t, i) => (
            <RevealOnScroll key={t.year} delay={i * 0.1} className="flex gap-6">
              <span className="w-16 shrink-0 font-mono text-sm text-clay">{t.year}</span>
              <p className="border-l border-ink/10 pl-6 text-ink-soft dark:border-cream/15 dark:text-cream/70">{t.text}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="bg-paper-dim/50 py-20 dark:bg-espresso-soft/30">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-6 sm:grid-cols-2 sm:px-10">
          <RevealOnScroll className="rounded-card bg-cream p-8 dark:bg-espresso-soft">
            <Compass className="h-7 w-7 text-clay" strokeWidth={1.75} />
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink dark:text-cream">Our Mission</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-cream/60">
              To pour a genuinely good cup of coffee and a warm plate of food for the people who live and work within
              walking distance of us — no pretension, no rush.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1} className="rounded-card bg-cream p-8 dark:bg-espresso-soft">
            <Heart className="h-7 w-7 text-clay" strokeWidth={1.75} />
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink dark:text-cream">Our Vision</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-cream/60">
              A neighbourhood café in every neighbourhood — small enough to know your name, good enough that you never
              need to look elsewhere.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <SectionHeading eyebrow="Behind the counter" title="Meet the Team" align="center" />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-clay/20 to-sage/20 font-display text-3xl font-semibold text-clay-deep dark:text-clay-soft">
                {member.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <h4 className="font-display text-lg font-semibold text-ink dark:text-cream">{member.name}</h4>
              <p className="font-mono text-xs uppercase tracking-wider text-clay">{member.role}</p>
              <p className="text-sm text-ink-soft dark:text-cream/60">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
