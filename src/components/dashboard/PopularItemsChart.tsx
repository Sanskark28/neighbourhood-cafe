import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { popularItemsSeries } from '@/data/dashboardData';

const colors = ['#BD5F3B', '#D98862', '#8F4128', '#6E8B74', '#AD8A54'];

export function PopularItemsChart() {
  return (
    <div className="rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft">
      <h3 className="font-display text-lg font-semibold text-ink dark:text-cream">Popular Items</h3>
      <p className="text-xs text-ink-soft/60 dark:text-cream/40">By order volume, this month</p>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={popularItemsSeries} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="currentColor" className="text-ink/8 dark:text-cream/10" />
            <XAxis type="number" tick={{ fontSize: 11 }} stroke="currentColor" className="text-ink-soft dark:text-cream/50" />
            <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 12 }} stroke="currentColor" className="text-ink-soft dark:text-cream/50" />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid rgb(0 0 0 / 0.08)', fontSize: 13 }} />
            <Bar dataKey="orders" radius={[0, 6, 6, 0]} barSize={18}>
              {popularItemsSeries.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
