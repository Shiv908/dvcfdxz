'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FloatingInput } from './FloatingInput';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { loginWithEmail, signupWithEmail } from '@/app/slices/authSlice';

const emailSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type EmailFormData = z.infer<typeof emailSchema>;

interface EmailLoginFormProps {
  onSuccess?: () => void;
  isSignup?: boolean;
}

export function EmailLoginForm({ onSuccess, isSignup = false }: EmailLoginFormProps) {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const onSubmit = async (data: EmailFormData) => {
    try {
      setFormError(null);
      const action = isSignup ? signupWithEmail : loginWithEmail;
      const result = await dispatch(action(data)).unwrap();
      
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
      <FloatingInput
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        disabled={isLoading}
      />

      <FloatingInput
        label="Password"
        type="password"
        {...register('password')}
        error={errors.password?.message}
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
            {isSignup ? 'Creating Account...' : 'Signing In...'}
          </span>
        ) : isSignup ? (
          'Create Account'
        ) : (
          'Sign In'
        )}
      </motion.button>
    </motion.form>
  );
}
