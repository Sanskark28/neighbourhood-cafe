import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { DataTable, type Column } from '@/components/dashboard/DataTable';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { reservations } from '@/data/dashboardData';
import type { Reservation } from '@/types';

const columns: Column<Reservation>[] = [
  { header: 'Reservation', accessor: (r) => <span className="font-mono text-xs">{r.id}</span> },
  { header: 'Name', accessor: (r) => r.name },
  { header: 'Date', accessor: (r) => new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) },
  { header: 'Time', accessor: (r) => r.time },
  { header: 'Guests', accessor: (r) => r.guests },
  { header: 'Request', accessor: (r) => r.request ?? '—', className: 'max-w-xs text-ink-soft dark:text-cream/60' },
  { header: 'Status', accessor: (r) => <StatusBadge status={r.status} /> },
];

export default function DashboardReservations() {
  return (
    <div>
      <DashboardTopbar title="Reservations" subtitle={`${reservations.length} upcoming bookings`} />
      <div className="p-6 sm:p-8">
        <DataTable columns={columns} rows={reservations} />
      </div>
    </div>
  );
}
