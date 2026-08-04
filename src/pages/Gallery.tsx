import { motion } from 'framer-motion';
import { Heart, Camera } from 'lucide-react';
import { galleryImages } from '@/data/contentData';
import { SectionHeading } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function Gallery() {
  return (
    <div className="pt-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading eyebrow="@neighbourhood.cafe" title="Gallery" align="center" description="Moments from the counter, the kitchen, and the regulars who make both worth showing up for." />

        <div className="mt-6 flex justify-center">
          <Button variant="outline" icon={<Camera size={16} />}>Follow on Instagram</Button>
        </div>

        <div className="mt-14 columns-2 gap-4 pb-24 sm:columns-3 [&>*]:mb-4">
          {[...galleryImages, ...galleryImages.slice(0, 4)].map((img, i) => (
            <motion.div
              key={`${img.id}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 6) * 0.05, duration: 0.5 }}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl"
            >
              <img src={img.src} alt={img.caption} loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-espresso/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-sm text-cream">{img.caption}</p>
                <span className="mt-1 flex items-center gap-1 text-xs text-cream/70">
                  <Heart size={12} className="fill-clay-soft text-clay-soft" /> {img.likes}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
