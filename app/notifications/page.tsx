'use client';

import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { markAsRead, markAllAsRead } from '@/lib/features/notificationsSlice';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Bell, Info, AlertTriangle, CheckCircle, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotificationsPage() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.notifications);

  const unreadCount = items.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="container mx-auto max-w-md p-4 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
           <ChevronLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-xl font-bold">Notifications</h1>
        <div className="w-9" /> {/* Spacer for centering */}
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          You have <span className="font-bold text-black dark:text-white">{unreadCount}</span> unread messages
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={() => dispatch(markAllAsRead())}>
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
             <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full">
                <Bell className="w-10 h-10 text-gray-400" />
             </div>
             <div>
               <h3 className="text-lg font-medium">No notifications</h3>
               <p className="text-sm text-gray-500">You&apos;re all caught up!</p>
             </div>
          </div>
        ) : (
          items.map((notification) => (
            <Card 
              key={notification.id} 
              className={`p-4 transition-colors cursor-pointer ${
                !notification.read 
                  ? 'bg-blue-50/50 border-blue-100 dark:bg-blue-900/10 dark:border-blue-900/30' 
                  : 'bg-white dark:bg-gray-950'
              }`}
              onClick={() => dispatch(markAsRead(notification.id))}
            >
              <div className="flex gap-4">
                <div className={`mt-1 flex-shrink-0 ${!notification.read ? 'opacity-100' : 'opacity-70'}`}>
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className={`text-sm font-medium ${!notification.read ? 'text-black dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                      {notification.title}
                    </h4>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                      {new Date(notification.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {notification.message}
                  </p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
