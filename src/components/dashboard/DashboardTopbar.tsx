import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { Moon, Sun, Bell } from 'lucide-react';

export function DashboardTopbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <div className="flex items-center justify-between border-b border-ink/8 bg-cream/70 px-6 py-5 backdrop-blur-md dark:border-cream/10 dark:bg-espresso-soft/70 sm:px-8">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink dark:text-cream">{title}</h1>
        {subtitle && <p className="text-sm text-ink-soft dark:text-cream/50">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button onClick={toggleTheme} className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-ink/5 dark:text-cream/70 dark:hover:bg-cream/10">
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <button className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-ink/5 dark:text-cream/70 dark:hover:bg-cream/10">
          <Bell size={16} />
        </button>
        <div className="flex items-center gap-2 rounded-full bg-ink/5 py-1 pl-1 pr-3 dark:bg-cream/10">
          <div className="grid h-7 w-7 place-items-center rounded-full bg-clay font-display text-xs font-semibold text-white">
            {(user?.name ?? 'A').charAt(0)}
          </div>
          <span className="text-sm font-medium text-ink dark:text-cream">{user?.name ?? 'Admin'}</span>
        </div>
      </div>
    </div>
  );
}
