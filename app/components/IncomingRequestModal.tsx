'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/app/hooks/useAppDispatch';
import { acceptRequest, declineRequest, updateCountdown } from '@/app/store/slices/driverSlice';
import { RootState } from '@/app/store';
import { MockMap } from './MockMap';
import { useEffect } from 'react';

export function IncomingRequestModal() {
  const dispatch = useAppDispatch();
  const incomingRequest = useSelector((state: RootState) => state.driver.incomingRequest);

  useEffect(() => {
    if (!incomingRequest) return;

    const timer = setInterval(() => {
      dispatch(updateCountdown(Math.max(0, incomingRequest.countdown - 1)));
    }, 1000);

    return () => clearInterval(timer);
  }, [incomingRequest, dispatch]);

  const handleAccept = () => {
    if (incomingRequest) {
      dispatch(acceptRequest({
        id: incomingRequest.id,
        rider: incomingRequest.rider,
        pickupLocation: incomingRequest.pickupLocation,
        dropoffLocation: incomingRequest.dropoffLocation,
        fare: incomingRequest.estimatedFare,
        status: 'accepted',
      }));
    }
  };

  const handleDecline = () => {
    dispatch(declineRequest());
  };

  return (
    <AnimatePresence>
      {incomingRequest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'flex-end',
          }}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{
              width: '100%',
              maxHeight: '90vh',
              backgroundColor: 'var(--color-background)',
              borderTopLeftRadius: '1.5rem',
              borderTopRightRadius: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Map Section */}
            <div className="w-full h-64 bg-gray-200 dark:bg-gray-700">
              <MockMap showRoute={true} />
            </div>

            {/* Content Section */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Countdown Timer */}
              <div className="text-center">
                <motion.div
                  key={incomingRequest.countdown}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  style={{
                    fontSize: '3.75rem',
                    fontWeight: 'bold',
                    color: '#22c55e',
                  }}
                >
                  {incomingRequest.countdown}
                </motion.div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">seconds to respond</p>
              </div>

              {/* Rider Info */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                <div className="w-16 h-16 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                  <span className="text-xl font-semibold text-gray-600 dark:text-gray-300">
                    {incomingRequest.rider.name[0]}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {incomingRequest.rider.name}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                    <span>★ {incomingRequest.rider.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>

              {/* Locations */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Pickup</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {incomingRequest.pickupLocation}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Dropoff</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {incomingRequest.dropoffLocation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Trip Info */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Duration</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {incomingRequest.estimatedDuration} min
                  </p>
                </div>
                <div className="p-3 bg-lime-50 dark:bg-lime-950 rounded-lg">
                  <p className="text-xs text-lime-700 dark:text-lime-300 mb-1">Est. Earnings</p>
                  <p className="font-semibold text-lime-700 dark:text-lime-300">
                    ${incomingRequest.estimatedFare.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 p-6 bg-gray-50 dark:bg-neutral-800 border-t border-gray-200 dark:border-neutral-700">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ flex: 1 }}
              >
                <button
                  onClick={handleDecline}
                  className="w-full py-3 px-4 rounded-lg font-semibold text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-neutral-700 hover:bg-gray-300 dark:hover:bg-neutral-600 transition-colors"
                >
                  Decline
                </button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ flex: 1 }}
              >
                <button
                  onClick={handleAccept}
                  className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-lime-500 hover:bg-lime-600 dark:bg-lime-600 dark:hover:bg-lime-700 transition-colors"
                >
                  Accept
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
