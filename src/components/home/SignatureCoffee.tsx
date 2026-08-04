import { useNavigate } from 'react-router-dom';
import { menuItems } from '@/data/menuData';
import { SectionHeading } from '@/components/ui/Primitives';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';

export function SignatureCoffee() {
  const navigate = useNavigate();
  const featured = menuItems.filter((m) => m.category === 'coffee' || m.category === 'cold-brew').slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Roasted three streets away"
          title={<>Signature<br />Coffee</>}
          description="Small-batch beans from Chikmagalur, roasted weekly and brewed the way each cup deserves."
        />
        <Button variant="outline" icon={<ArrowUpRight size={16} />} onClick={() => navigate('/menu')}>
          Full Menu
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((item, i) => (
          <MenuItemCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
