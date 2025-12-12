'use client';

import * as React from 'react';
import { useAppSelector } from '@/lib/hooks';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MapPin, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function TripCompletedPage() {
  const params = useParams();
  const id = params?.id as string;
  const { trips } = useAppSelector((state) => state.history);
  
  // Find trip or use default mock if not found (for demo)
  const trip = trips.find(t => t.id === id) || trips[0];

  return (
    <div className="container mx-auto max-w-md min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <div className="flex-1 p-6 flex flex-col items-center justify-center space-y-8">
         <div className="flex flex-col items-center space-y-4">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
               <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-2xl font-bold">Trip Completed!</h1>
            <p className="text-gray-500">How was your ride?</p>
         </div>

         <Card className="w-full p-6 space-y-6">
            <div className="flex flex-col items-center space-y-1 pb-6 border-b border-gray-100 dark:border-gray-800">
               <div className="text-sm text-gray-500">Total Fare</div>
               <div className="text-4xl font-bold">${trip.cost.toFixed(2)}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
               <div>
                  <div className="text-xs text-gray-500 uppercase">Distance</div>
                  <div className="font-semibold text-lg">{trip.distance || '5.2 km'}</div>
               </div>
               <div>
                  <div className="text-xs text-gray-500 uppercase">Time</div>
                  <div className="font-semibold text-lg">{trip.duration || '15 min'}</div>
               </div>
            </div>

            <div className="space-y-4 pt-2">
               <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                     <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                     <div className="text-xs text-gray-500">Pickup</div>
                     <div className="font-medium text-sm">{trip.from}</div>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                     <MapPin className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                     <div className="text-xs text-gray-500">Dropoff</div>
                     <div className="font-medium text-sm">{trip.to}</div>
                  </div>
               </div>
            </div>
         </Card>
      </div>

      <div className="p-6 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 space-y-3 pb-10">
         <Link href={`/trip/${id}/rate`} className="w-full">
            <Button className="w-full h-12 text-base">Rate Driver</Button>
         </Link>
         <Link href="/" className="w-full">
            <Button variant="ghost" className="w-full">Skip</Button>
         </Link>
      </div>
    </div>
  );
}
