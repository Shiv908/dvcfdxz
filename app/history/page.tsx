'use client';

import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { setFilter } from '@/lib/features/historySlice';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Clock, Calendar, Star } from 'lucide-react';

export default function HistoryPage() {
  const dispatch = useAppDispatch();
  const { trips, filter } = useAppSelector((state) => state.history);

  const filteredTrips = trips.filter((trip) => {
    if (filter === 'all') return true;
    return trip.status === filter;
  });

  return (
    <div className="container mx-auto max-w-md p-4 space-y-6 pb-20">
      <h1 className="text-2xl font-bold tracking-tight">Your Trips</h1>
      
      <Tabs defaultValue={filter} onValueChange={(val) => dispatch(setFilter(val as 'all' | 'completed' | 'cancelled'))}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        {filteredTrips.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
             <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full">
                <Clock className="w-8 h-8 text-gray-400" />
             </div>
             <div>
               <h3 className="text-lg font-medium">No trips found</h3>
               <p className="text-sm text-gray-500">You haven&apos;t taken any trips yet.</p>
             </div>
          </div>
        ) : (
          filteredTrips.map((trip) => (
            <Card key={trip.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(trip.date).toLocaleDateString()} • {new Date(trip.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <CardTitle className="text-lg mt-1">${trip.cost.toFixed(2)}</CardTitle>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium uppercase ${
                    trip.status === 'completed' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {trip.status}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pb-4">
                <div className="flex items-start gap-2">
                   <div className="flex flex-col items-center gap-1 mt-1">
                      <div className="w-2 h-2 rounded-full bg-gray-400" />
                      <div className="w-0.5 h-8 bg-gray-200 dark:bg-gray-800" />
                      <div className="w-2 h-2 rounded-full bg-black dark:bg-white" />
                   </div>
                   <div className="flex-1 space-y-4">
                      <div className="text-sm">
                        <div className="text-gray-500 dark:text-gray-400 text-xs">Pickup</div>
                        <div className="font-medium">{trip.from}</div>
                      </div>
                      <div className="text-sm">
                        <div className="text-gray-500 dark:text-gray-400 text-xs">Dropoff</div>
                        <div className="font-medium">{trip.to}</div>
                      </div>
                   </div>
                </div>
                
                <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
                  <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold">
                    {trip.driver.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{trip.driver.name}</div>
                    <div className="text-xs text-gray-500">{trip.driver.vehicle}</div>
                  </div>
                  {trip.rating && (
                    <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/20 px-2 py-1 rounded text-xs font-medium text-yellow-700 dark:text-yellow-500">
                       <Star className="w-3 h-3 fill-current" />
                       {trip.rating}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
