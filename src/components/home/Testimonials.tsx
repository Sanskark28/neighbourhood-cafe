import { testimonials } from '@/data/contentData';
import { RatingStars, SectionHeading } from '@/components/ui/Primitives';

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="mx-3 flex w-[340px] shrink-0 flex-col gap-4 rounded-card bg-cream p-7 shadow-soft dark:bg-espresso-soft">
      <RatingStars rating={t.rating} />
      <p className="font-display text-lg italic leading-snug text-ink dark:text-cream">&ldquo;{t.quote}&rdquo;</p>
      <div className="mt-auto flex items-center gap-3 pt-2">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-clay/15 font-display text-sm font-semibold text-clay-deep dark:text-clay-soft">
          {t.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium text-ink dark:text-cream">{t.name}</p>
          <p className="text-xs text-ink-soft dark:text-cream/50">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const loop = [...testimonials, ...testimonials];
  return (
    <section className="overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading eyebrow="Word on the street" title="From the Neighbourhood" align="center" />
      </div>
      <div className="group relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <TestimonialCard key={`${t.id}-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
