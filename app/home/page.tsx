'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logout } from '@/app/slices/authSlice';

export default function HomePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, authMethod } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/onboarding');
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/onboarding');
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-gray-900 dark:text-white"
          >
            RideShare
          </motion.h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors"
          >
            Logout
          </motion.button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8"
        >
          {/* Welcome Message */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold text-gray-900 dark:text-white mb-2"
          >
            Welcome{user.name ? `, ${user.name}` : ''}! 👋
          </motion.h2>

          {/* User Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4 mt-6"
          >
            <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Account Details
              </h3>
              <div className="space-y-2 text-gray-700 dark:text-gray-300">
                {user.email && (
                  <p>
                    <span className="font-medium">Email:</span> {user.email}
                  </p>
                )}
                {user.phone && (
                  <p>
                    <span className="font-medium">Phone:</span> {user.countryCode}{' '}
                    {user.phone}
                  </p>
                )}
                <p>
                  <span className="font-medium">Auth Method:</span>{' '}
                  <span className="capitalize">{authMethod}</span>
                </p>
              </div>
            </div>

            {/* Features Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {[
                {
                  title: '🚗 Book a Ride',
                  description: 'Quick pickup in just a few taps',
                },
                {
                  title: '💰 Wallet',
                  description: 'Manage your balance and payments',
                },
                {
                  title: '❤️ Favorites',
                  description: 'Save your frequent destinations',
                },
                {
                  title: '📊 History',
                  description: 'View your trip history and receipts',
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Status Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
          >
            <p className="text-green-700 dark:text-green-400 font-medium">
              ✅ You&apos;re all set! You can now start booking rides.
            </p>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
