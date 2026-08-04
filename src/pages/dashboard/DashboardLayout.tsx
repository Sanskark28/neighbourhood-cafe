import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { useAuth } from '@/context/AuthContext';

export default function DashboardLayout() {
  const { user } = useAuth();

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-paper-dim/40 dark:bg-espresso/60">
      <Sidebar />
      <div className="lg:pl-64">
        <Outlet />
      </div>
    </div>
  );
}
