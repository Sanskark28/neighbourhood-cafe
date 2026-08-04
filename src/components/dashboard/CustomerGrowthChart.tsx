import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { customerGrowthSeries } from '@/data/dashboardData';

export function CustomerGrowthChart() {
  return (
    <div className="rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft">
      <h3 className="font-display text-lg font-semibold text-ink dark:text-cream">Customer Growth</h3>
      <p className="text-xs text-ink-soft/60 dark:text-cream/40">Cumulative registered customers</p>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={customerGrowthSeries} margin={{ left: -20 }}>
            <defs>
              <linearGradient id="customerFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6E8B74" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#6E8B74" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-ink/8 dark:text-cream/10" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-ink-soft dark:text-cream/50" />
            <YAxis tick={{ fontSize: 11 }} stroke="currentColor" className="text-ink-soft dark:text-cream/50" />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid rgb(0 0 0 / 0.08)', fontSize: 13 }} />
            <Area type="monotone" dataKey="customers" stroke="#6E8B74" strokeWidth={2.5} fill="url(#customerFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
