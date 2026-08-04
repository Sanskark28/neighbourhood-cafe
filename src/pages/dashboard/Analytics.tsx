import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { RevenueOrdersChart } from '@/components/dashboard/RevenueOrdersChart';
import { PopularItemsChart } from '@/components/dashboard/PopularItemsChart';
import { CustomerGrowthChart } from '@/components/dashboard/CustomerGrowthChart';

export default function DashboardAnalytics() {
  return (
    <div>
      <DashboardTopbar title="Analytics" subtitle="Deep-dive into revenue, orders, and growth trends" />
      <div className="space-y-6 p-6 sm:p-8">
        <RevenueOrdersChart />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PopularItemsChart />
          <CustomerGrowthChart />
        </div>
      </div>
    </div>
  );
}
