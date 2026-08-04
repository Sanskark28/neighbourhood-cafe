import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from '@/context/ThemeContext';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/order/CartDrawer';
import { LoadingScreen } from '@/components/layout/LoadingScreen';
import { PageTransition } from '@/components/layout/PageTransition';

import Home from '@/pages/Home';
import Menu from '@/pages/Menu';
import OurStory from '@/pages/OurStory';
import Gallery from '@/pages/Gallery';
import Reservations from '@/pages/Reservations';
import Order from '@/pages/Order';
import Contact from '@/pages/Contact';
import Login from '@/pages/Login';

import DashboardLayout from '@/pages/dashboard/DashboardLayout';
import Overview from '@/pages/dashboard/Overview';
import DashboardOrders from '@/pages/dashboard/Orders';
import DashboardReservations from '@/pages/dashboard/Reservations';
import DashboardMenu from '@/pages/dashboard/MenuManagement';
import DashboardCustomers from '@/pages/dashboard/Customers';
import DashboardGallery from '@/pages/dashboard/GalleryManagement';
import DashboardReviews from '@/pages/dashboard/Reviews';
import DashboardAnalytics from '@/pages/dashboard/Analytics';
import DashboardCoupons from '@/pages/dashboard/Coupons';
import DashboardSettings from '@/pages/dashboard/DashboardSettings';

function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<SiteLayout><PageTransition><Home /></PageTransition></SiteLayout>} />
        <Route path="/menu" element={<SiteLayout><PageTransition><Menu /></PageTransition></SiteLayout>} />
        <Route path="/story" element={<SiteLayout><PageTransition><OurStory /></PageTransition></SiteLayout>} />
        <Route path="/gallery" element={<SiteLayout><PageTransition><Gallery /></PageTransition></SiteLayout>} />
        <Route path="/reservations" element={<SiteLayout><PageTransition><Reservations /></PageTransition></SiteLayout>} />
        <Route path="/order" element={<SiteLayout><PageTransition><Order /></PageTransition></SiteLayout>} />
        <Route path="/contact" element={<SiteLayout><PageTransition><Contact /></PageTransition></SiteLayout>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="orders" element={<DashboardOrders />} />
          <Route path="reservations" element={<DashboardReservations />} />
          <Route path="menu" element={<DashboardMenu />} />
          <Route path="customers" element={<DashboardCustomers />} />
          <Route path="gallery" element={<DashboardGallery />} />
          <Route path="reviews" element={<DashboardReviews />} />
          <Route path="analytics" element={<DashboardAnalytics />} />
          <Route path="coupons" element={<DashboardCoupons />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <LoadingScreen />
            <AnimatedRoutes />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
