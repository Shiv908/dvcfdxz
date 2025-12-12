'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Clock, Bell, User, Wallet, LayoutDashboard } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-2 px-4 flex justify-between items-center z-50 max-w-md mx-auto">
      <Link href="/" className={`flex flex-col items-center gap-1 p-2 ${isActive('/') ? 'text-black dark:text-white' : 'text-gray-400'}`}>
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-medium">Home</span>
      </Link>
      
      <Link href="/history" className={`flex flex-col items-center gap-1 p-2 ${isActive('/history') ? 'text-black dark:text-white' : 'text-gray-400'}`}>
        <Clock className="w-5 h-5" />
        <span className="text-[10px] font-medium">Activity</span>
      </Link>
      
      <Link href="/dashboard" className={`flex flex-col items-center gap-1 p-2 ${isActive('/dashboard') ? 'text-black dark:text-white' : 'text-gray-400'}`}>
        <LayoutDashboard className="w-5 h-5" />
        <span className="text-[10px] font-medium">Drive</span>
      </Link>

      <Link href="/wallet" className={`flex flex-col items-center gap-1 p-2 ${isActive('/wallet') ? 'text-black dark:text-white' : 'text-gray-400'}`}>
        <Wallet className="w-5 h-5" />
        <span className="text-[10px] font-medium">Wallet</span>
      </Link>
      
      <Link href="/notifications" className={`flex flex-col items-center gap-1 p-2 ${isActive('/notifications') ? 'text-black dark:text-white' : 'text-gray-400'}`}>
        <Bell className="w-5 h-5" />
        <span className="text-[10px] font-medium">Alerts</span>
      </Link>
      
      <Link href="/settings" className={`flex flex-col items-center gap-1 p-2 ${isActive('/settings') ? 'text-black dark:text-white' : 'text-gray-400'}`}>
        <User className="w-5 h-5" />
        <span className="text-[10px] font-medium">Account</span>
      </Link>
    </div>
  );
}
