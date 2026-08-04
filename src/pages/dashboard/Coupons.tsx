import { useState } from 'react';
import { Plus } from 'lucide-react';
import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { DataTable, type Column } from '@/components/dashboard/DataTable';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { Button } from '@/components/ui/Button';
import { coupons as initialCoupons } from '@/data/dashboardData';
import type { Coupon } from '@/types';

export default function DashboardCoupons() {
  const [coupons, setCoupons] = useState(initialCoupons);

  const toggle = (id: string) =>
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));

  const columns: Column<Coupon>[] = [
    { header: 'Code', accessor: (c) => <span className="font-mono text-sm font-medium">{c.code}</span> },
    { header: 'Description', accessor: (c) => c.description, className: 'max-w-sm text-ink-soft dark:text-cream/60' },
    { header: 'Discount', accessor: (c) => `${c.discountPercent}%` },
    { header: 'Redeemed', accessor: (c) => c.usedCount.toLocaleString('en-IN') },
    { header: 'Status', accessor: (c) => (
      <button onClick={() => toggle(c.id)}>
        <StatusBadge status={c.active ? 'active' : 'inactive'} />
      </button>
    ) },
  ];

  return (
    <div>
      <DashboardTopbar title="Coupons" subtitle={`${coupons.filter((c) => c.active).length} active codes`} />
      <div className="p-6 sm:p-8">
        <div className="mb-4 flex justify-end">
          <Button size="sm" icon={<Plus size={15} />} iconPosition="left">New Coupon</Button>
        </div>
        <DataTable columns={columns} rows={coupons} />
      </div>
    </div>
  );
}
