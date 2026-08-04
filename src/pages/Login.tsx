import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { CoffeeMark } from '@/components/ui/SignatureArt';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await login(email, password);
    setLoading(false);
    if (res.success) {
      navigate(email.toLowerCase().includes('admin') ? '/dashboard' : '/');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper-dim/40 px-6 dark:bg-espresso-soft/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-card bg-cream p-8 shadow-lift dark:bg-espresso-soft sm:p-10"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <CoffeeMark className="h-12 w-12 text-clay" />
          <h1 className="font-display text-2xl font-semibold text-ink dark:text-cream">Welcome Back</h1>
          <p className="text-sm text-ink-soft dark:text-cream/60">Sign in to your Neighbourhood account.</p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="flex items-center gap-1.5 font-medium text-ink dark:text-cream"><Mail size={14} /> Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="flex items-center gap-1.5 font-medium text-ink dark:text-cream"><Lock size={14} /> Password</span>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-clay dark:border-cream/15 dark:bg-espresso dark:text-cream"
            />
          </label>

          {error && <p className="text-sm text-clay">{error}</p>}

          <Button type="submit" size="lg" className="w-full justify-center" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-ink-soft/70 dark:text-cream/40">
          Demo auth — use an email containing "admin" to view the dashboard. Swap in Supabase Auth for production.
        </p>
      </motion.div>
    </div>
  );
}
