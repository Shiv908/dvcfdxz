'use client';

import * as React from 'react';
import { useAppSelector } from '@/lib/hooks';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MapPin, CreditCard, ChevronLeft, Shield, Phone, MessageSquare } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';

export default function TripDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const { trips } = useAppSelector((state) => state.history);
  
  const trip = trips.find(t => t.id === id) || trips[0];

  return (
    <div className="container mx-auto max-w-md bg-gray-50 dark:bg-gray-900 min-h-screen pb-20">
      {/* Map Placeholder */}
      <div className="h-64 bg-gray-200 dark:bg-gray-800 w-full relative">
         <div className="absolute top-4 left-4 z-10">
            <Button variant="secondary" size="icon" className="rounded-full shadow-lg" onClick={() => router.back()}>
               <ChevronLeft className="w-5 h-5" />
            </Button>
         </div>
         <div className="w-full h-full flex items-center justify-center text-gray-400">
            <MapPin className="w-10 h-10 mb-2" />
            <span className="absolute mt-14 text-xs font-medium">Map Preview</span>
         </div>
      </div>

      <div className="-mt-6 relative z-10 px-4 space-y-4">
         {/* Driver Card */}
         <Card className="p-4 shadow-lg border-none">
            <div className="flex items-center gap-4">
               <div className="w-14 h-14 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center font-bold text-lg">
                  {trip.driver.name.charAt(0)}
               </div>
               <div className="flex-1">
                  <h2 className="font-bold text-lg">{trip.driver.name}</h2>
                  <div className="text-sm text-gray-500">{trip.driver.vehicle}</div>
                  <div className="flex items-center gap-1 mt-1">
                     <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-500 text-xs px-1.5 py-0.5 rounded font-bold">
                        ★ {trip.driver.rating}
                     </span>
                     <span className="text-xs text-gray-400">• 1,234 rides</span>
                  </div>
               </div>
               <div className="flex gap-2">
                  <Button size="icon" variant="secondary" className="rounded-full w-10 h-10">
                     <MessageSquare className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="secondary" className="rounded-full w-10 h-10">
                     <Phone className="w-5 h-5" />
                  </Button>
               </div>
            </div>
         </Card>

         {/* Trip Info */}
         <div className="space-y-4 px-2">
             <div className="flex justify-between items-center">
               <div className="text-xl font-bold">${trip.cost.toFixed(2)}</div>
               <div className="text-sm text-gray-500">{new Date(trip.date).toLocaleString()}</div>
             </div>

             <div className="space-y-6 relative">
                 <div className="absolute left-3.5 top-2 bottom-6 w-0.5 bg-gray-200 dark:bg-gray-800" />
                 
                 <div className="flex gap-4 relative">
                    <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 z-10 ring-4 ring-gray-50 dark:ring-gray-900">
                       <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                       <div className="text-xs text-gray-500 uppercase font-medium">Pickup 10:30 AM</div>
                       <div className="font-medium text-sm mt-0.5">{trip.from}</div>
                    </div>
                 </div>

                 <div className="flex gap-4 relative">
                    <div className="w-7 h-7 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0 z-10 ring-4 ring-gray-50 dark:ring-gray-900">
                       <MapPin className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                       <div className="text-xs text-gray-500 uppercase font-medium">Dropoff 10:45 AM</div>
                       <div className="font-medium text-sm mt-0.5">{trip.to}</div>
                    </div>
                 </div>
             </div>
         </div>

         {/* Payment Breakdown */}
         <Card className="p-4 space-y-3">
             <h3 className="font-semibold text-sm">Payment Breakdown</h3>
             <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                   <span className="text-gray-500">Trip Fare</span>
                   <span>${(trip.cost * 0.8).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-gray-500">Tax & Fees</span>
                   <span>${(trip.cost * 0.1).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-gray-500">Tip</span>
                   <span>${(trip.cost * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-800 pt-2 flex justify-between font-bold">
                   <span>Total</span>
                   <span>${trip.cost.toFixed(2)}</span>
                </div>
             </div>
             <div className="pt-2 flex items-center gap-2 text-xs text-gray-500">
                <CreditCard className="w-3 h-3" />
                Paid with Visa ending in 4242
             </div>
         </Card>

         <div className="flex justify-center pt-4">
            <Button variant="ghost" className="text-gray-500 hover:text-gray-900 dark:hover:text-gray-100">
               <Shield className="w-4 h-4 mr-2" /> Report an issue
            </Button>
         </div>
      </div>
    </div>
  );
}
