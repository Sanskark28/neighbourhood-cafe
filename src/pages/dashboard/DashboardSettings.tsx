import { Moon, Sun } from 'lucide-react';
import { DashboardTopbar } from '@/components/dashboard/DashboardTopbar';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';

export default function DashboardSettings() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <div>
      <DashboardTopbar title="Settings" subtitle="Café profile, appearance, and integrations" />
      <div className="max-w-2xl space-y-6 p-6 sm:p-8">
        <div className="rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft">
          <h3 className="font-display text-lg font-semibold text-ink dark:text-cream">Café Profile</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-ink dark:text-cream">Café Name</span>
              <input defaultValue="Neighbourhood" className="rounded-xl border border-ink/10 bg-paper px-4 py-2.5 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream" />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-ink dark:text-cream">Admin Email</span>
              <input defaultValue={user?.email ?? ''} className="rounded-xl border border-ink/10 bg-paper px-4 py-2.5 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream" />
            </label>
          </div>
          <Button size="sm" className="mt-5">Save Changes</Button>
        </div>

        <div className="flex items-center justify-between rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink dark:text-cream">Appearance</h3>
            <p className="text-sm text-ink-soft dark:text-cream/50">Switch between light and dark mode.</p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 rounded-full border border-ink/10 px-4 py-2 text-sm font-medium dark:border-cream/15 dark:text-cream"
          >
            {theme === 'light' ? <Sun size={15} /> : <Moon size={15} />}
            {theme === 'light' ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="rounded-card bg-cream p-6 shadow-soft dark:bg-espresso-soft">
          <h3 className="font-display text-lg font-semibold text-ink dark:text-cream">Integrations</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft dark:text-cream/60">
            <li className="flex items-center justify-between"><span>Supabase (Auth + Database)</span><span className="font-mono text-xs text-clay">Not connected</span></li>
            <li className="flex items-center justify-between"><span>Razorpay (Payments)</span><span className="font-mono text-xs text-clay">Not connected</span></li>
            <li className="flex items-center justify-between"><span>Cloudinary (Media)</span><span className="font-mono text-xs text-clay">Not connected</span></li>
            <li className="flex items-center justify-between"><span>Resend (Email)</span><span className="font-mono text-xs text-clay">Not connected</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
