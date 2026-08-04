import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { DataTable, type Column } from '@/components/dashboard/DataTable';
import { RatingStars } from '@/components/ui/Primitives';
import { reviews } from '@/data/dashboardData';
import type { Review } from '@/types';

const columns: Column<Review>[] = [
  { header: 'Customer', accessor: (r) => r.name },
  { header: 'Item', accessor: (r) => r.itemName ?? '—' },
  { header: 'Rating', accessor: (r) => <RatingStars rating={r.rating} /> },
  { header: 'Comment', accessor: (r) => r.comment, className: 'max-w-sm text-ink-soft dark:text-cream/60' },
  { header: 'Date', accessor: (r) => new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) },
];

export default function DashboardReviews() {
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  return (
    <div>
      <DashboardTopbar title="Reviews" subtitle={`${reviews.length} reviews · ${avg} average rating`} />
      <div className="p-6 sm:p-8">
        <DataTable columns={columns} rows={reviews} />
      </div>
    </div>
  );
}
