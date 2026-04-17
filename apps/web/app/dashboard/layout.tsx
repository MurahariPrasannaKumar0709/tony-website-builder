"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, LogOut, Code, FileText, Settings } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Force redirect unauthenticated users back to login
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleSignOut = () => {
    signOut(auth);
  };

  // Prevent flash of dashboard content before redirect kicks in
  if (loading || !user) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar Navigation */}
      <div className="w-64 border-r border-border bg-zinc-900/40 p-4 flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-2 px-2 py-4 mb-8">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">A</span>
          </div>
          <span className="font-bold text-lg">AI Builder</span>
        </div>

        <nav className="flex-1 space-y-2">
          <a href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-medium transition-colors">
            <LayoutDashboard size={18} /> Projects
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-zinc-800/50 hover:text-foreground transition-colors">
            <Code size={18} /> Component Registry
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-zinc-800/50 hover:text-foreground transition-colors">
            <FileText size={18} /> Documentation
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-zinc-800/50 hover:text-foreground transition-colors">
            <Settings size={18} /> Settings
          </a>
        </nav>

        <div className="mt-auto border-t border-border pt-4">
          <div className="flex items-center gap-3 px-3 py-3 mb-2">
            <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-medium uppercase">
              {user.email?.charAt(0) || user.displayName?.charAt(0) || 'U'}
            </div>
            <div className="flex flex-col flex-1 overflow-hidden">
              <span className="text-sm font-medium truncate">{user.displayName || 'Developer'}</span>
              <span className="text-xs text-muted-foreground truncate">{user.email}</span>
            </div>
          </div>
          <button 
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10 flex items-center px-8">
          <h1 className="text-sm font-medium text-muted-foreground">Workspace / <span className="text-foreground font-semibold">Projects</span></h1>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
