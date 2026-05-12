
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { LogOut, User, History, Settings } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export function UserNav() {
  const { userData, user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      toast({
        title: "Signed out",
        description: "You have been securely logged out of the portal.",
      });
      router.push('/login');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Sign out failed",
        description: error.message,
      });
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full hover:bg-primary/10 transition-colors">
          <Avatar className="h-10 w-10 border-2 border-primary/20">
            <AvatarImage src="" alt={userData?.name} />
            <AvatarFallback className="bg-primary text-white font-bold">
              {userData?.name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 mt-2 border-none shadow-2xl p-2" align="end" forceMount>
        <DropdownMenuLabel className="font-normal p-3">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-bold leading-none font-headline text-primary">{userData?.name || 'Voter Profile'}</p>
            <p className="text-xs leading-none text-muted-foreground font-body truncate">{userData?.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-secondary/50" />
        <DropdownMenuGroup className="p-1">
          <DropdownMenuItem onClick={() => router.push('/dashboard/settings')} className="cursor-pointer gap-2 py-2 rounded-md">
            <User className="h-4 w-4 opacity-70" />
            <span>Profile Settings</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push('/dashboard/audit')} className="cursor-pointer gap-2 py-2 rounded-md">
            <History className="h-4 w-4 opacity-70" />
            <span>Activity Logs</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push('/dashboard/settings?tab=security')} className="cursor-pointer gap-2 py-2 rounded-md">
            <Settings className="h-4 w-4 opacity-70" />
            <span>Security</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="bg-secondary/50" />
        <DropdownMenuItem 
          onClick={handleLogout} 
          className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer gap-2 py-2 rounded-md font-semibold"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
