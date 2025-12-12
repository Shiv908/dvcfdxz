'use client';

import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { toggleDarkMode, toggleOnline } from '@/lib/features/profileSlice';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  User, Mail, Phone, Moon, Sun, Shield, 
  LogOut, ChevronRight, Car, MapPin
} from 'lucide-react';

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const { name, email, phone, darkMode, online } = useAppSelector((state) => state.profile);

  // Apply dark mode class to html element (rudimentary implementation)
  if (typeof document !== 'undefined') {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  return (
    <div className="container mx-auto max-w-md p-4 space-y-6 pb-20">
      <h1 className="text-2xl font-bold tracking-tight">Profile & Settings</h1>

      {/* Profile Header */}
      <div className="flex items-center gap-4 py-4">
        <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-2xl font-bold relative">
          {name.charAt(0)}
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-full border-2 border-white dark:border-gray-950 flex items-center justify-center">
             <User className="w-3 h-3 text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold">{name}</h2>
          <div className="text-sm text-gray-500">{email}</div>
          <Button variant="link" className="px-0 h-auto text-blue-600 dark:text-blue-400">Edit Profile</Button>
        </div>
      </div>

      {/* Account Settings */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider px-1">Account</h3>
        
        <Card className="divide-y divide-gray-100 dark:divide-gray-800 overflow-hidden">
           <div className="p-4 flex items-center gap-3">
              <User className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                 <div className="text-xs text-gray-500">Full Name</div>
                 <div className="text-sm font-medium">{name}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
           </div>
           
           <div className="p-4 flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                 <div className="text-xs text-gray-500">Email Address</div>
                 <div className="text-sm font-medium">{email}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
           </div>

           <div className="p-4 flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                 <div className="text-xs text-gray-500">Phone Number</div>
                 <div className="text-sm font-medium">{phone}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
           </div>
        </Card>
      </div>

      {/* Preferences */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider px-1">Preferences</h3>
        
        <Card className="divide-y divide-gray-100 dark:divide-gray-800 overflow-hidden">
           <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900" onClick={() => dispatch(toggleDarkMode())}>
              <div className="flex items-center gap-3">
                {darkMode ? <Moon className="w-5 h-5 text-purple-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
                <span className="text-sm font-medium">Dark Mode</span>
              </div>
              <div className={`w-10 h-6 rounded-full p-1 transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
                 <div className={`w-4 h-4 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-4' : 'translate-x-0'}`} />
              </div>
           </div>
           
           <div className="p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div className="flex-1 text-sm font-medium">Saved Places</div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
           </div>

           <div className="p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900">
              <Shield className="w-5 h-5 text-gray-400" />
              <div className="flex-1 text-sm font-medium">Privacy & Security</div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
           </div>
        </Card>
      </div>
      
      {/* Driver Options (if applicable) */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider px-1">Drive</h3>
        
        <Card className="p-4 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <Car className="w-5 h-5 text-blue-500" />
              <div>
                 <div className="text-sm font-medium">Driver Mode</div>
                 <div className="text-xs text-gray-500">{online ? 'You are online' : 'You are offline'}</div>
              </div>
           </div>
           <Button 
             size="sm" 
             variant={online ? 'destructive' : 'default'}
             onClick={() => dispatch(toggleOnline())}
           >
             {online ? 'Go Offline' : 'Go Online'}
           </Button>
        </Card>
      </div>

      <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 border-red-200 dark:border-red-900">
        <LogOut className="w-4 h-4 mr-2" /> Log Out
      </Button>
    </div>
  );
}
