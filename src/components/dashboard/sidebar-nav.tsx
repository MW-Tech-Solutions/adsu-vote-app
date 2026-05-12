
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
  ShieldAlert, 
  History, 
  Landmark, 
  LogOut,
  FileText,
  UserCheck,
  UsersRound
} from 'lucide-react';
import { useUser } from '@/firebase/auth/use-user';

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Active Elections', href: '/dashboard/elections', icon: Vote },
  { name: 'Voters', href: '/dashboard/voters', icon: UsersRound, adminOnly: true },
  { name: 'My Ballot', href: '/dashboard/voting', icon: UserCheck, voterOnly: true },
  { name: 'Candidates', href: '/dashboard/candidates', icon: Users },
  { name: 'Real-time Results', href: '/dashboard/results', icon: BarChart3 },
  { name: 'Reports', href: '/dashboard/reports', icon: FileText },
  { name: 'Anomaly Detection', href: '/dashboard/anomalies', icon: ShieldAlert, adminOnly: true },
  { name: 'Audit Logs', href: '/dashboard/audit', icon: History, adminOnly: true },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { isAdmin, userData } = useUser();

  const filteredItems = navItems.filter(item => {
    if (item.adminOnly && !isAdmin) return false;
    if (item.voterOnly && userData?.role !== 'voter') return false;
    return true;
  });

  return (
    <div className="flex flex-col h-full text-white">
      <div className="p-6 flex items-center gap-2">
        <Landmark className="h-8 w-8 text-accent" />
        <span className="text-xl font-bold font-headline tracking-tight">AcadeVote AI</span>
      </div>
      
      <nav className="flex-1 px-4 py-2 space-y-1">
        {filteredItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all group",
                isActive 
                  ? "bg-white text-primary shadow-sm" 
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-white/60 group-hover:text-white")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/10">
        <Link 
          href="/login" 
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-destructive hover:text-white transition-all group"
        >
          <LogOut className="h-5 w-5 text-white/60 group-hover:text-white" />
          Logout
        </Link>
      </div>
    </div>
  );
}
