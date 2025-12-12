'use client';

import * as React from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { rateTrip } from '@/lib/features/historySlice';
import { Button } from '@/components/ui/Button';
import { Star, ChevronLeft } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { Input } from '@/components/ui/Input';

export default function RateTripPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const dispatch = useAppDispatch();
  const { trips } = useAppSelector((state) => state.history);
  
  const trip = trips.find(t => t.id === id) || trips[0];
  
  const [rating, setRating] = React.useState(0);
  const [feedback, setFeedback] = React.useState('');
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);

  const tags = ['Clean car', 'Good driving', 'Polite', 'Safe', 'On time', 'Good music'];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = () => {
    dispatch(rateTrip({ tripId: id, rating }));
    router.push('/');
  };

  return (
    <div className="container mx-auto max-w-md min-h-screen bg-white dark:bg-gray-950 flex flex-col p-6 pb-20">
       <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
           <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-bold">Rate Trip</h1>
        <div className="w-9" />
      </div>

      <div className="flex-1 flex flex-col items-center space-y-8">
         <div className="flex flex-col items-center space-y-2">
            <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-xl font-bold mb-2">
               {trip.driver.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold">{trip.driver.name}</h2>
            <div className="text-sm text-gray-500">{trip.driver.vehicle}</div>
         </div>

         <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
               <button 
                  key={star}
                  onClick={() => setRating(star)}
                  className="focus:outline-none transition-transform hover:scale-110"
               >
                  <Star 
                     className={`w-10 h-10 ${
                        star <= rating 
                           ? 'fill-yellow-400 text-yellow-400' 
                           : 'fill-gray-100 text-gray-200 dark:fill-gray-800 dark:text-gray-700'
                     }`} 
                  />
               </button>
            ))}
         </div>

         <div className="w-full space-y-4">
            <h3 className="text-center font-medium">What went well?</h3>
            <div className="flex flex-wrap justify-center gap-2">
               {tags.map((tag) => (
                  <button
                     key={tag}
                     onClick={() => toggleTag(tag)}
                     className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                        selectedTags.includes(tag)
                           ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                           : 'bg-transparent text-gray-600 border-gray-200 dark:text-gray-400 dark:border-gray-800'
                     }`}
                  >
                     {tag}
                  </button>
               ))}
            </div>
         </div>

         <div className="w-full">
            <Input 
               placeholder="Additional comments..." 
               value={feedback}
               onChange={(e) => setFeedback(e.target.value)}
               className="h-24 pb-16" // Simulating textarea
            />
         </div>
      </div>

      <Button 
         className="w-full h-12 text-base mt-6" 
         disabled={rating === 0}
         onClick={handleSubmit}
      >
         Submit Review
      </Button>
    </div>
  );
}
