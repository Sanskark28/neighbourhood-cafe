import { useState } from 'react';
import { Upload, Trash2, Heart } from 'lucide-react';
import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { Button } from '@/components/ui/Button';
import { galleryImages as initialImages } from '@/data/contentData';

export default function DashboardGallery() {
  const [images, setImages] = useState(initialImages);

  return (
    <div>
      <DashboardTopbar title="Gallery" subtitle={`${images.length} published photos`} />
      <div className="p-6 sm:p-8">
        <div className="mb-4 flex justify-end">
          <Button size="sm" icon={<Upload size={15} />} iconPosition="left">Upload to Cloudinary</Button>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img) => (
            <div key={img.id} className="group relative overflow-hidden rounded-2xl">
              <img src={img.src} alt={img.caption} className="aspect-square w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-espresso/80 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  onClick={() => setImages((prev) => prev.filter((i) => i.id !== img.id))}
                  className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-cream/90 text-ink hover:bg-red-500 hover:text-white"
                >
                  <Trash2 size={14} />
                </button>
                <div>
                  <p className="text-xs text-cream">{img.caption}</p>
                  <span className="flex items-center gap-1 text-[0.65rem] text-cream/70"><Heart size={10} /> {img.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
