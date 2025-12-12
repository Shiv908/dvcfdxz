'use client';

import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { toggleOnline } from '@/lib/features/profileSlice';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Car, Star, TrendingUp, MapPin } from 'lucide-react';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { online, stats } = useAppSelector((state) => state.profile);

  return (
    <div className="container mx-auto max-w-md p-4 space-y-6 pb-20">
      <div className="flex items-center justify-between">
         <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
         <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
            online ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
         }`}>
            <div className={`w-2 h-2 rounded-full ${online ? 'bg-green-500' : 'bg-gray-400'}`} />
            {online ? 'ONLINE' : 'OFFLINE'}
         </div>
      </div>

      <Card className="bg-black text-white dark:bg-gray-800 border-none relative overflow-hidden">
         <div className="absolute top-0 right-0 p-3 opacity-10">
            <TrendingUp className="w-32 h-32" />
         </div>
         <CardContent className="pt-6 relative z-10">
            <div className="text-gray-400 text-sm font-medium">Today&apos;s Earnings</div>
            <div className="text-4xl font-bold mt-1">$124.50</div>
            <div className="text-sm text-green-400 mt-2 flex items-center gap-1">
               <TrendingUp className="w-3 h-3" /> +15% from yesterday
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-800">
               <div>
                  <div className="text-gray-400 text-xs">TRIPS</div>
                  <div className="text-xl font-bold">8</div>
               </div>
               <div>
                  <div className="text-gray-400 text-xs">HOURS</div>
                  <div className="text-xl font-bold">4.2</div>
               </div>
            </div>
         </CardContent>
      </Card>

      {!online ? (
         <Button 
            className="w-full h-14 text-lg bg-green-600 hover:bg-green-700 text-white"
            onClick={() => dispatch(toggleOnline())}
         >
            GO ONLINE
         </Button>
      ) : (
         <Button 
            className="w-full h-14 text-lg bg-red-600 hover:bg-red-700 text-white"
            onClick={() => dispatch(toggleOnline())}
         >
            GO OFFLINE
         </Button>
      )}

      <div className="grid grid-cols-2 gap-4">
         <Card className="p-4 flex flex-col items-center justify-center text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
               <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-2xl font-bold">{stats.rating}</div>
            <div className="text-xs text-gray-500">Rating</div>
         </Card>
         
         <Card className="p-4 flex flex-col items-center justify-center text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
               <Car className="w-5 h-5" />
            </div>
            <div className="text-2xl font-bold">{stats.trips}</div>
            <div className="text-xs text-gray-500">Total Trips</div>
         </Card>
      </div>
      
      <div className="space-y-3">
         <h3 className="font-semibold text-lg">Recent Trips</h3>
         
         <Card className="p-4">
            <div className="flex justify-between items-start">
               <div>
                  <div className="font-bold text-lg">$24.50</div>
                  <div className="text-xs text-gray-500">Today, 2:30 PM</div>
               </div>
               <div className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs">
                  Completed
               </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm">
               <MapPin className="w-4 h-4 text-gray-400" />
               <span className="truncate">456 Market St</span>
            </div>
         </Card>
         
         <Card className="p-4">
            <div className="flex justify-between items-start">
               <div>
                  <div className="font-bold text-lg">$18.20</div>
                  <div className="text-xs text-gray-500">Today, 1:15 PM</div>
               </div>
               <div className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs">
                  Completed
               </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm">
               <MapPin className="w-4 h-4 text-gray-400" />
               <span className="truncate">Central Station</span>
            </div>
         </Card>
      </div>
    </div>
  );
}
