import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MapPin, ArrowRight, User, Wallet, History, Bell } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto max-w-md p-4 space-y-6 pb-20">
       <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold">
               E
             </div>
             <h1 className="font-bold text-lg">EngineRide</h1>
          </div>
          <div className="flex items-center gap-2">
             <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full font-bold">
                $12.50
             </div>
          </div>
       </div>

       {/* Hero / Map Placeholder */}
       <Card className="overflow-hidden border-none shadow-md">
          <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
             <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <MapPin className="w-12 h-12" />
             </div>
             <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white dark:bg-gray-950 p-4 rounded-xl shadow-lg flex items-center gap-4">
                   <div className="w-3 h-3 bg-blue-500 rounded-full" />
                   <div className="flex-1 text-sm font-medium text-gray-400">Where to?</div>
                   <Button size="icon" className="h-8 w-8 rounded-full">
                      <ArrowRight className="w-4 h-4" />
                   </Button>
                </div>
             </div>
          </div>
       </Card>

       <div className="grid grid-cols-2 gap-4">
          <Link href="/history">
             <Card className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer">
                <History className="w-6 h-6 mb-2 text-blue-500" />
                <div className="font-semibold">History</div>
                <div className="text-xs text-gray-500">Past trips</div>
             </Card>
          </Link>
          <Link href="/wallet">
             <Card className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer">
                <Wallet className="w-6 h-6 mb-2 text-green-500" />
                <div className="font-semibold">Wallet</div>
                <div className="text-xs text-gray-500">Payments</div>
             </Card>
          </Link>
          <Link href="/notifications">
             <Card className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer">
                <Bell className="w-6 h-6 mb-2 text-amber-500" />
                <div className="font-semibold">Alerts</div>
                <div className="text-xs text-gray-500">Updates</div>
             </Card>
          </Link>
          <Link href="/settings">
             <Card className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer">
                <User className="w-6 h-6 mb-2 text-purple-500" />
                <div className="font-semibold">Profile</div>
                <div className="text-xs text-gray-500">Settings</div>
             </Card>
          </Link>
       </div>

       <div className="space-y-3">
          <h3 className="font-semibold text-lg">Active Trip Demo</h3>
          
          <Link href="/trip/1/details">
            <Card className="p-4 mb-2 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer">
               <div className="flex items-center justify-between">
                  <div className="font-medium">Trip Details</div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
               </div>
               <div className="text-xs text-gray-500 mt-1">View ongoing trip map & details</div>
            </Card>
          </Link>

          <Link href="/trip/1/completed">
            <Card className="p-4 mb-2 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer">
               <div className="flex items-center justify-between">
                  <div className="font-medium">Trip Summary</div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
               </div>
               <div className="text-xs text-gray-500 mt-1">Post-trip cost & stats</div>
            </Card>
          </Link>

          <Link href="/trip/1/rate">
            <Card className="p-4 mb-2 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer">
               <div className="flex items-center justify-between">
                  <div className="font-medium">Rate Driver</div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
               </div>
               <div className="text-xs text-gray-500 mt-1">Feedback screen</div>
            </Card>
          </Link>
       </div>
    </div>
  );
}
