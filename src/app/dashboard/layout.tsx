'use client';

import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { UserNav } from '@/components/dashboard/user-nav';
import { Bell, Search, Menu, LayoutDashboard } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col fixed inset-y-0 bg-primary z-50">
        <SidebarNav />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Sticky Header with Premium Styling */}
        <header className="sticky top-0 z-40 w-full border-b bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
          <div className="flex h-16 items-center justify-between px-6 lg:px-10">
            <div className="flex items-center gap-4 flex-1">
              <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden hover:bg-slate-100">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 border-none w-72">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Navigation Menu</SheetTitle>
                    <SheetDescription>Access dashboard sections and settings.</SheetDescription>
                  </SheetHeader>
                  <SidebarNav />
                </SheetContent>
              </Sheet>

              <div className="relative w-full max-w-md hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input 
                  placeholder="Quick search..." 
                  className="pl-10 h-10 bg-slate-100 border-none focus-visible:ring-primary/20 focus-visible:ring-2 rounded-full text-sm" 
                />
              </div>
              
              <div className="lg:hidden flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <LayoutDashboard className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-primary font-headline">ADSU Vote</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 lg:gap-6">
              <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-full text-slate-500 hover:text-primary hover:bg-primary/5 transition-all">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-accent border-2 border-white"></span>
              </Button>
              <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
              <UserNav />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden">
          <div className="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out">
            {children}
          </div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
