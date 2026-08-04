import { ComposedChart, Line, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { revenueSeries } from '@/data/dashboardData';

export function RevenueOrdersChart() {
  return (
    <div className="rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft">
      <h3 className="font-display text-lg font-semibold text-ink dark:text-cream">Revenue &amp; Orders</h3>
      <p className="text-xs text-ink-soft/60 dark:text-cream/40">Last six months</p>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={revenueSeries} margin={{ left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-ink/8 dark:text-cream/10" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-ink-soft dark:text-cream/50" />
            <YAxis yAxisId="left" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} stroke="currentColor" className="text-ink-soft dark:text-cream/50" />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="currentColor" className="text-ink-soft dark:text-cream/50" />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: '1px solid rgb(0 0 0 / 0.08)', fontSize: 13 }}
              formatter={(value, name) => {
                const num = typeof value === 'number' ? value : Number(value);
                return name === 'revenue' ? [`₹${num.toLocaleString('en-IN')}`, 'Revenue'] : [num, 'Orders'];
              }}
            />
            <Bar yAxisId="left" dataKey="revenue" fill="#BD5F3B" radius={[6, 6, 0, 0]} barSize={28} />
            <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#6E8B74" strokeWidth={2.5} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
