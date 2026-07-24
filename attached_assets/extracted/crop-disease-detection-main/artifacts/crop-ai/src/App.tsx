import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { AuthProvider, useAuth } from '@/lib/auth';

import { SidebarLayout } from '@/components/layout/SidebarLayout';

import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import DetectDisease from '@/pages/disease/Detect';
import DiseaseHistory from '@/pages/disease/History';
import DiseaseDetail from '@/pages/disease/Detail';
import PredictYield from '@/pages/yield/Predict';
import YieldHistory from '@/pages/yield/History';
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminUsers from '@/pages/admin/Users';
import AdminPredictions from '@/pages/admin/Predictions';

const queryClient = new QueryClient();

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-serif font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Page not found</p>
      </div>
    </div>
  );
}

// Route Guards
function ProtectedRoute({ component: Component, adminOnly = false }: { component: any, adminOnly?: boolean }) {
  const { isAuthenticated, isAdmin, isFarmer } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/login');
    } else if (adminOnly && !isAdmin) {
      setLocation('/dashboard'); // redirect farmer to their dashboard
    } else if (!adminOnly && isAdmin && location !== '/admin' && !location.startsWith('/admin')) {
      // Redirect admin to admin dashboard if they try to access farmer routes
      // Note: we can allow admin to see farmer routes if desired, but let's separate them
      setLocation('/admin');
    }
  }, [isAuthenticated, isAdmin, adminOnly, setLocation, location]);

  if (!isAuthenticated || (adminOnly && !isAdmin)) return null;

  return (
    <SidebarLayout>
      <Component />
    </SidebarLayout>
  );
}

function PublicOnlyRoute({ component: Component }: { component: any }) {
  const { isAuthenticated, isAdmin } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation(isAdmin ? '/admin' : '/dashboard');
    }
  }, [isAuthenticated, isAdmin, setLocation]);

  if (isAuthenticated) return null;

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login"><PublicOnlyRoute component={Login} /></Route>
      <Route path="/register"><PublicOnlyRoute component={Register} /></Route>
      
      {/* Farmer Routes */}
      <Route path="/dashboard"><ProtectedRoute component={Dashboard} /></Route>
      {/*
      <Route path="/disease/detect"><ProtectedRoute component={DetectDisease} /></Route>
      <Route path="/disease/history"><ProtectedRoute component={DiseaseHistory} /></Route>
      <Route path="/disease/:id"><ProtectedRoute component={DiseaseDetail} /></Route>
      <Route path="/yield/predict"><ProtectedRoute component={PredictYield} /></Route>
      <Route path="/yield/history"><ProtectedRoute component={YieldHistory} /></Route>
      */}

      {/* Admin Routes */}
      {/*
      <Route path="/admin"><ProtectedRoute component={AdminDashboard} adminOnly /></Route>
      <Route path="/admin/users"><ProtectedRoute component={AdminUsers} adminOnly /></Route>
      <Route path="/admin/predictions"><ProtectedRoute component={AdminPredictions} adminOnly /></Route>
      */}
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;