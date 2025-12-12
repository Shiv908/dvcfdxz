'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { OnboardingScreen } from '@/app/components/OnboardingScreen';
import { WelcomeIllustration } from '@/app/components/illustrations/WelcomeIllustration';
import { FastIllustration } from '@/app/components/illustrations/FastIllustration';
import { SafeIllustration } from '@/app/components/illustrations/SafeIllustration';
import { AffordableIllustration } from '@/app/components/illustrations/AffordableIllustration';

const screens = [
  {
    id: 'welcome',
    title: 'Welcome to RideShare',
    description: 'Your journey to affordable, reliable rides starts here.',
    illustration: <WelcomeIllustration />,
    benefits: ['Easy booking', 'Trusted drivers', 'Great experience'],
  },
  {
    id: 'fast',
    title: 'Fast & Convenient',
    description: 'Get a ride in just a few taps. Pick-up in minutes.',
    illustration: <FastIllustration />,
    benefits: ['Quick pickup times', 'Real-time tracking', 'Multiple options'],
  },
  {
    id: 'safe',
    title: 'Safe & Secure',
    description: 'Your safety is our priority with verified drivers.',
    illustration: <SafeIllustration />,
    benefits: ['Verified drivers', 'Live tracking', 'Emergency support'],
  },
  {
    id: 'affordable',
    title: 'Affordable Rates',
    description: 'Transparent pricing with no hidden charges.',
    illustration: <AffordableIllustration />,
    benefits: ['Clear pricing', 'Wallet options', 'Regular discounts'],
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep === screens.length - 1) {
      router.push('/auth/login');
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const screen = screens[currentStep];

  return (
    <AnimatePresence mode="wait">
      <OnboardingScreen
        key={screen.id}
        title={screen.title}
        description={screen.description}
        benefits={screen.benefits}
        illustration={screen.illustration}
        currentStep={currentStep}
        totalSteps={screens.length}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </AnimatePresence>
  );
}
