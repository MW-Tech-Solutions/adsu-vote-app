
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Vote, 
  Users, 
  Settings, 
  BarChart3, 
  History, 
  Landmark, 
  LogOut,
  FileText,
  UserCheck,
  UsersRound,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { useUser } from '@/firebase/auth/use-user';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Election Portal', href: '/dashboard/elections', icon: Landmark },
  { name: 'Faculty Management', href: '/dashboard/academic', icon: GraduationCap, superAdminOnly: true },
  { name: 'My Ballot', href: '/dashboard/voting', icon: UserCheck, voterOnly: true },
  { name: 'Voters Roll', href: '/dashboard/voters', icon: UsersRound, adminOnly: true },
  { name: 'Candidates', href: '/dashboard/candidates', icon: Users },
  { name: 'Live Results', href: '/dashboard/results', icon: BarChart3 },
  { name: 'Analytics', href: '/dashboard/reports', icon: FileText, adminOnly: true },
  { name: 'Security Audit', href: '/dashboard/audit', icon: History, adminOnly: true },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { isAdmin, isSuperAdmin, userData } = useUser();

  const filteredItems = navItems.filter(item => {
    if (item.superAdminOnly && !isSuperAdmin) return false;
    if (item.adminOnly && !isAdmin) return false;
    if (item.voterOnly && userData?.role !== 'voter') return false;
    return true;
  });

  return (
    <div className="flex flex-col h-full text-white bg-primary">
      <div className="p-8 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
          <ShieldCheck className="h-6 w-6 text-accent" />
        </div>
        <div>
          <span className="text-xl font-bold font-headline tracking-tight block">ADSU Vote</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent/80 leading-none">Official System</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        {filteredItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group relative",
                isActive 
                  ? "bg-white text-primary shadow-lg shadow-black/10" 
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "text-white/50 group-hover:text-white")} />
              {item.name}
              {isActive && <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-accent" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto border-t border-white/10 bg-black/5">
        <div className="mb-4 px-2">
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Signed in as</p>
          <p className="text-xs font-semibold truncate text-white/90">{userData?.name || 'Voter'}</p>
        </div>
        <Link 
          href="/login" 
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-destructive hover:text-white transition-all group"
        >
          <LogOut className="h-5 w-5 text-white/40 group-hover:text-white" />
          Secure Logout
        </Link>
      </div>
    </div>
  );
}
