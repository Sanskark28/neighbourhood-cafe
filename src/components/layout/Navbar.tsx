import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, ShoppingBag, User } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { CoffeeMark } from '@/components/ui/SignatureArt';
import { Button } from '@/components/ui/Button';

const links = [
  { to: '/menu', label: 'Menu' },
  { to: '/story', label: 'Our Story' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/order', label: 'Order Online' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { itemCount, setCartOpen } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-500 sm:px-7 ${
          scrolled ? 'glass shadow-soft py-2.5' : 'py-1'
        }`}
      >
        <NavLink to="/" className="flex items-center gap-2.5">
          <CoffeeMark className="h-8 w-8 text-clay" />
          <span className="font-display text-xl font-semibold tracking-tight text-ink dark:text-cream">
            Neighbourhood
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-clay'
                    : 'text-ink-soft hover:text-ink dark:text-cream/70 dark:hover:text-cream'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 dark:text-cream/80 dark:hover:bg-cream/10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 dark:text-cream/80 dark:hover:bg-cream/10"
          >
            <ShoppingBag size={17} />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-clay font-mono text-[0.6rem] text-white">
                {itemCount}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate(user ? (user.role === 'admin' ? '/dashboard' : '/') : '/login')}
            aria-label="Account"
            className="hidden h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 sm:grid dark:text-cream/80 dark:hover:bg-cream/10"
          >
            <User size={17} />
          </button>

          <Button size="sm" className="hidden md:inline-flex" onClick={() => navigate('/reservations')}>
            Reserve Table
          </Button>

          <button
            className="grid h-9 w-9 place-items-center rounded-full text-ink-soft lg:hidden dark:text-cream/80"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="glass mx-4 mt-2 rounded-3xl p-4 shadow-lift lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-ink hover:bg-ink/5 dark:text-cream dark:hover:bg-cream/10"
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-ink hover:bg-ink/5 dark:text-cream dark:hover:bg-cream/10"
              >
                Login
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
