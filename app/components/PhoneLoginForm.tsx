'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FloatingInput } from './FloatingInput';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { loginWithPhone } from '@/app/slices/authSlice';

const phoneSchema = z.object({
  countryCode: z.string().min(1, 'Country is required'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
});

type PhoneFormData = z.infer<typeof phoneSchema>;

const countryCodes = [
  { code: '+1', country: 'United States' },
  { code: '+44', country: 'United Kingdom' },
  { code: '+91', country: 'India' },
  { code: '+86', country: 'China' },
  { code: '+81', country: 'Japan' },
  { code: '+33', country: 'France' },
  { code: '+49', country: 'Germany' },
  { code: '+39', country: 'Italy' },
  { code: '+34', country: 'Spain' },
  { code: '+61', country: 'Australia' },
];

interface PhoneLoginFormProps {
  onSuccess?: () => void;
}

export function PhoneLoginForm({ onSuccess }: PhoneLoginFormProps) {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      countryCode: '+1',
    },
  });

  const onSubmit = async (data: PhoneFormData) => {
    try {
      setFormError(null);
      const result = await dispatch(
        loginWithPhone({ phone: data.phone, countryCode: data.countryCode })
      ).unwrap();
      
      if (result) {
        reset();
        onSuccess?.();
      }
    } catch (err) {
      setFormError(err as string);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 w-full max-w-md"
    >
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Country
        </label>
        <select
          {...register('countryCode')}
          disabled={isLoading}
          className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-all"
        >
          {countryCodes.map(({ code, country }) => (
            <option key={code} value={code}>
              {country} ({code})
            </option>
          ))}
        </select>
        {errors.countryCode && (
          <p className="mt-1 text-sm text-red-500 dark:text-red-400">
            {errors.countryCode.message}
          </p>
        )}
      </motion.div>

      <FloatingInput
        label="Phone Number"
        type="tel"
        placeholder="1234567890"
        {...register('phone')}
        error={errors.phone?.message}
        disabled={isLoading}
      />

      {(formError || error) && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <p className="text-sm text-red-700 dark:text-red-400">
            {formError || error}
          </p>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: isLoading ? 1 : 1.02 }}
        whileTap={{ scale: isLoading ? 1 : 0.98 }}
        type="submit"
        disabled={isLoading}
        className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin">⚙️</span>
            Verifying...
          </span>
        ) : (
          'Send OTP'
        )}
      </motion.button>
    </motion.form>
  );
}
