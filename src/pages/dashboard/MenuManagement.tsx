import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { DataTable, type Column } from '@/components/dashboard/DataTable';
import { Badge } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';
import { menuItems as initialItems } from '@/data/menuData';
import type { MenuItem } from '@/types';

export default function DashboardMenu() {
  const [items, setItems] = useState<MenuItem[]>(initialItems);

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  const columns: Column<MenuItem>[] = [
    { header: 'Item', accessor: (i) => (
      <div className="flex items-center gap-3">
        <img src={i.image} alt={i.name} className="h-10 w-10 rounded-lg object-cover" />
        <span className="font-medium">{i.name}</span>
      </div>
    ) },
    { header: 'Category', accessor: (i) => <span className="capitalize">{i.category.replace('-', ' ')}</span> },
    { header: 'Price', accessor: (i) => `₹${i.price}` },
    { header: 'Rating', accessor: (i) => i.rating.toFixed(1) },
    { header: 'Tags', accessor: (i) => (
      <div className="flex flex-wrap gap-1">{i.tags.map((t) => <Badge key={t} tone={t === 'vegan' ? 'sage' : 'clay'}>{t}</Badge>)}</div>
    ) },
    { header: '', accessor: (i) => (
      <div className="flex items-center gap-1">
        <button className="grid h-8 w-8 place-items-center rounded-lg text-ink-soft hover:bg-ink/5 dark:text-cream/60 dark:hover:bg-cream/10">
          <Pencil size={14} />
        </button>
        <button onClick={() => remove(i.id)} className="grid h-8 w-8 place-items-center rounded-lg text-ink-soft hover:bg-red-500/10 hover:text-red-500 dark:text-cream/60">
          <Trash2 size={14} />
        </button>
      </div>
    ) },
  ];

  return (
    <div>
      <DashboardTopbar title="Menu Management" subtitle={`${items.length} live items across 9 categories`} />
      <div className="p-6 sm:p-8">
        <div className="mb-4 flex justify-end">
          <Button size="sm" icon={<Plus size={15} />} iconPosition="left">Add Item</Button>
        </div>
        <DataTable columns={columns} rows={items} />
      </div>
    </div>
  );
}
