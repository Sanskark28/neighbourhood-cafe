import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingCart, CalendarCheck, UtensilsCrossed, Users,
  Images, Star, BarChart3, Ticket, Settings, LogOut,
} from 'lucide-react';
import { CoffeeMark } from '@/components/ui/SignatureArt';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/dashboard/reservations', label: 'Reservations', icon: CalendarCheck },
  { to: '/dashboard/menu', label: 'Menu Management', icon: UtensilsCrossed },
  { to: '/dashboard/customers', label: 'Customers', icon: Users },
  { to: '/dashboard/gallery', label: 'Gallery', icon: Images },
  { to: '/dashboard/reviews', label: 'Reviews', icon: Star },
  { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/dashboard/coupons', label: 'Coupons', icon: Ticket },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-ink/8 bg-cream lg:flex dark:border-cream/10 dark:bg-espresso-soft">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <CoffeeMark className="h-8 w-8 text-clay" />
        <span className="font-display text-lg font-semibold text-ink dark:text-cream">Neighbourhood</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-clay text-white'
                  : 'text-ink-soft hover:bg-ink/5 dark:text-cream/70 dark:hover:bg-cream/10'
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-ink/8 p-3 dark:border-cream/10">
        <button
          onClick={() => { logout(); navigate('/'); }}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-clay/10 hover:text-clay dark:text-cream/70"
        >
          <LogOut size={17} /> Log Out
        </button>
      </div>
    </aside>
  );
}
