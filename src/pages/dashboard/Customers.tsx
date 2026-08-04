import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { DataTable, type Column } from '@/components/dashboard/DataTable';
import { Badge } from '@/components/ui/Primitives';
import { testimonials } from '@/data/contentData';
import { orders } from '@/data/dashboardData';

interface Customer {
  id: string;
  name: string;
  orders: number;
  spent: number;
  tier: 'new' | 'regular' | 'vip';
}

const customers: Customer[] = testimonials.map((t, i) => {
  const relatedOrders = orders.filter((o) => o.customerName === t.name);
  const spent = relatedOrders.reduce((sum, o) => sum + o.total, 0) + (i + 1) * 1200;
  return {
    id: `CUST-${100 + i}`,
    name: t.name,
    orders: relatedOrders.length + (i + 2) * 3,
    spent,
    tier: spent > 5000 ? 'vip' : spent > 2500 ? 'regular' : 'new',
  };
});

const columns: Column<Customer>[] = [
  { header: 'Customer ID', accessor: (c) => <span className="font-mono text-xs">{c.id}</span> },
  { header: 'Name', accessor: (c) => c.name },
  { header: 'Orders', accessor: (c) => c.orders },
  { header: 'Lifetime Spend', accessor: (c) => `₹${c.spent.toLocaleString('en-IN')}` },
  { header: 'Tier', accessor: (c) => <Badge tone={c.tier === 'vip' ? 'clay' : c.tier === 'regular' ? 'sage' : 'ink'}>{c.tier}</Badge> },
];

export default function DashboardCustomers() {
  return (
    <div>
      <DashboardTopbar title="Customers" subtitle={`${customers.length} customer profiles`} />
      <div className="p-6 sm:p-8">
        <DataTable columns={columns} rows={customers} />
      </div>
    </div>
  );
}
