import React, { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/lib/auth';
import { 
  Sprout, 
  LayoutDashboard, 
  Scan, 
  History, 
  Calculator, 
  TrendingUp, 
  LogOut,
  Users,
  Database,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export function SidebarLayout({ children }: { children: ReactNode }) {
  const { logout, isAdmin, isFarmer } = useAuth();
  const [location, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const farmerLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/disease/detect', label: 'Detect Disease', icon: Scan },
    { href: '/disease/history', label: 'Disease History', icon: History },
    { href: '/yield/predict', label: 'Predict Yield', icon: Calculator },
    { href: '/yield/history', label: 'Yield History', icon: TrendingUp },
  ];

  const adminLinks = [
    { href: '/admin', label: 'Admin Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/predictions', label: 'All Predictions', icon: Database },
  ];

  const links = isAdmin ? adminLinks : isFarmer ? farmerLinks : [];

  const handleLogout = () => {
    logout();
    setLocation('/login');
  };

  const NavLinks = () => (
    <>
      <div className="flex-1 space-y-1 py-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href;
          return (
            <Link key={link.href} href={link.href} className="block">
              <span className={`flex items-center gap-3 px-4 py-3 mx-3 rounded-md transition-colors ${isActive ? 'bg-primary text-primary-foreground font-medium' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}`}>
                <Icon className="w-5 h-5" />
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="p-4 mt-auto border-t border-sidebar-border">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-md text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border h-full shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-sidebar-border">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
            <Sprout className="w-5 h-5" />
          </div>
          <span className="font-serif font-bold text-xl text-sidebar-foreground">CropAI</span>
        </div>
        <NavLinks />
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-sidebar border-b border-sidebar-border z-30 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Sprout className="w-6 h-6 text-primary" />
          <span className="font-serif font-bold text-lg">CropAI</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            className="fixed inset-0 top-16 bg-sidebar z-20 flex flex-col md:hidden border-r border-sidebar-border"
          >
            <NavLinks />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden md:mt-0 mt-16 relative">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}