'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface OnboardingScreenProps {
  title: string;
  description: string;
  benefits: string[];
  illustration?: React.ReactNode;
  currentStep: number;
  totalSteps: number;
  onNext?: () => void;
  onPrev?: () => void;
}

export function OnboardingScreen({
  title,
  description,
  benefits,
  illustration,
  currentStep,
  totalSteps,
  onNext,
  onPrev,
}: OnboardingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800 flex flex-col justify-between p-6"
    >
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        {illustration && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="w-48 h-48 flex items-center justify-center"
          >
            {illustration}
          </motion.div>
        )}

        <div className="text-center max-w-md">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-gray-900 dark:text-white mb-4"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-600 dark:text-gray-300 mb-6"
          >
            {description}
          </motion.p>

          {benefits.length > 0 && (
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-left space-y-3"
            >
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                >
                  <div className="w-5 h-5 rounded-full bg-blue-400 flex items-center justify-center text-white text-sm">
                    ✓
                  </div>
                  {benefit}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>
      </div>

      {/* Progress & Buttons */}
      <div className="space-y-4">
        {/* Progress Indicator */}
        <div className="flex gap-2 justify-center">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <motion.div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index <= currentStep
                  ? 'bg-blue-500 dark:bg-blue-400'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: index <= currentStep ? 1 : 1 }}
              style={{ width: index <= currentStep ? '24px' : '8px' }}
            />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center">
          {onPrev && currentStep > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onPrev}
              className="px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Previous
            </motion.button>
          )}
          {onNext && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNext}
              className={`px-8 py-3 rounded-lg font-medium text-white transition-all ${
                currentStep === totalSteps - 1
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:shadow-lg'
                  : 'bg-blue-500 hover:bg-blue-600'
              }`}
            >
              {currentStep === totalSteps - 1 ? 'Get Started' : 'Next'}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
