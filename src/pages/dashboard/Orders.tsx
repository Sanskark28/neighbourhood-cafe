import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { DataTable, type Column } from '@/components/dashboard/DataTable';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { orders } from '@/data/dashboardData';
import type { Order } from '@/types';

const columns: Column<Order>[] = [
  { header: 'Order ID', accessor: (o) => <span className="font-mono text-xs">{o.id}</span> },
  { header: 'Customer', accessor: (o) => o.customerName },
  { header: 'Items', accessor: (o) => o.items.map((i) => `${i.quantity}× ${i.name}`).join(', '), className: 'max-w-xs text-ink-soft dark:text-cream/60' },
  { header: 'Type', accessor: (o) => <span className="capitalize">{o.type}</span> },
  { header: 'Total', accessor: (o) => `₹${o.total}` },
  { header: 'Placed', accessor: (o) => new Date(o.placedAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) },
  { header: 'Status', accessor: (o) => <StatusBadge status={o.status} /> },
];

export default function DashboardOrders() {
  return (
    <div>
      <DashboardTopbar title="Orders" subtitle={`${orders.length} orders in the last 48 hours`} />
      <div className="p-6 sm:p-8">
        <DataTable columns={columns} rows={orders} />
      </div>
    </div>
  );
}
