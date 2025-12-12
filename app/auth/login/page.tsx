'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { EmailLoginForm } from '@/app/components/EmailLoginForm';
import { PhoneLoginForm } from '@/app/components/PhoneLoginForm';
import { GoogleSignInButton } from '@/app/components/GoogleSignInButton';
import { useAppSelector } from '@/app/hooks';

type LoginTab = 'email' | 'phone';

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<LoginTab>('email');
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/home');
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold text-gray-900 dark:text-white mb-2"
          >
            Sign In
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400"
          >
            Welcome back to RideShare
          </motion.p>
        </div>

        {/* Tab Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-2 mb-8 p-1 bg-gray-200 dark:bg-slate-700 rounded-lg"
        >
          {(['email', 'phone'] as const).map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-all capitalize ${
                activeTab === tab
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
              }`}
            >
              {tab === 'email' ? '📧 Email' : '📱 Phone'}
            </motion.button>
          ))}
        </motion.div>

        {/* Form Content */}
        <AnimatePresenceContent activeTab={activeTab} />

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-4 my-8"
        >
          <div className="flex-1 h-px bg-gray-300 dark:bg-slate-600" />
          <span className="text-sm text-gray-500 dark:text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-300 dark:bg-slate-600" />
        </motion.div>

        {/* Google Sign-In */}
        <GoogleSignInButton onSuccess={() => router.push('/home')} />

        {/* Sign Up Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-gray-600 dark:text-gray-400">
            Don&apos;t have an account?{' '}
            <button
              onClick={() => router.push('/auth/signup')}
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              Sign up here
            </button>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function AnimatePresenceContent({ activeTab }: { activeTab: LoginTab }) {
  return (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      {activeTab === 'email' && (
        <EmailLoginForm onSuccess={() => {}} />
      )}
      {activeTab === 'phone' && (
        <PhoneLoginForm onSuccess={() => {}} />
      )}
    </motion.div>
  );
}
