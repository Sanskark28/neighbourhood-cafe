import { IndianRupee, ShoppingBag, Users, Star } from 'lucide-react';
import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { StatCard } from '@/components/dashboard/StatCard';
import { RevenueOrdersChart } from '@/components/dashboard/RevenueOrdersChart';
import { PopularItemsChart } from '@/components/dashboard/PopularItemsChart';
import { CustomerGrowthChart } from '@/components/dashboard/CustomerGrowthChart';
import { DataTable, type Column } from '@/components/dashboard/DataTable';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { orders } from '@/data/dashboardData';
import type { Order } from '@/types';

const recentColumns: Column<Order>[] = [
  { header: 'Order', accessor: (o) => <span className="font-mono text-xs">{o.id}</span> },
  { header: 'Customer', accessor: (o) => o.customerName },
  { header: 'Total', accessor: (o) => `₹${o.total}` },
  { header: 'Status', accessor: (o) => <StatusBadge status={o.status} /> },
];

export default function Overview() {
  return (
    <div>
      <DashboardTopbar title="Overview" subtitle="Here's how Neighbourhood is doing today." />
      <div className="space-y-6 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Revenue (Aug)" value="₹5.73L" delta={5.7} icon={IndianRupee} />
          <StatCard label="Orders (Aug)" value="3,610" delta={4.3} icon={ShoppingBag} />
          <StatCard label="Active Customers" value="10,100" delta={8.6} icon={Users} tone="sage" />
          <StatCard label="Avg. Rating" value="4.8" delta={-1.2} icon={Star} tone="sage" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <RevenueOrdersChart />
          <PopularItemsChart />
        </div>
        <CustomerGrowthChart />

        <div>
          <h3 className="mb-3 font-display text-lg font-semibold text-ink dark:text-cream">Recent Orders</h3>
          <DataTable columns={recentColumns} rows={orders.slice(0, 5)} />
        </div>
      </div>
    </div>
  );
}
