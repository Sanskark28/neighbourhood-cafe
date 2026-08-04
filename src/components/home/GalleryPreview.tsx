import { useNavigate } from 'react-router-dom';
import { galleryImages } from '@/data/contentData';
import { SectionHeading, RevealOnScroll } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight, Heart } from 'lucide-react';

export function GalleryPreview() {
  const navigate = useNavigate();
  const preview = galleryImages.slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="@neighbourhood.cafe" title="A Look Inside" />
        <Button variant="outline" icon={<ArrowUpRight size={16} />} onClick={() => navigate('/gallery')}>
          Full Gallery
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {preview.map((img, i) => (
          <RevealOnScroll key={img.id} delay={i * 0.05} className={`group relative overflow-hidden rounded-2xl ${i === 0 || i === 4 ? 'row-span-2' : ''}`}>
            <img
              src={img.src}
              alt={img.caption}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              style={{ aspectRatio: i === 0 || i === 4 ? '1/2' : '1/1' }}
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso/70 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="flex items-center gap-1 text-xs text-cream">
                <Heart size={12} className="fill-clay-soft text-clay-soft" /> {img.likes}
              </span>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
