import React, { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Sprout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';

export function NavbarLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground shadow-sm">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight">CropAI</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#crops" className="hover:text-foreground transition-colors">Supported Crops</a>
          </nav>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Button asChild>
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button variant="ghost" asChild className="hidden sm:inline-flex">
                  <Link href="/login">Log in</Link>
                </Button>
                <Button asChild>
                  <Link href="/register">Get Started</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <footer className="bg-muted py-12 border-t border-border">
        <div className="container mx-auto px-4 md:px-8 text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sprout className="w-5 h-5 text-primary" />
            <span className="font-serif font-bold text-lg text-foreground">CropAI</span>
          </div>
          <p>AI-Powered Crop Disease Detection & Yield Prediction System</p>
          <p className="mt-4 opacity-60">&copy; {new Date().getFullYear()} CropAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}