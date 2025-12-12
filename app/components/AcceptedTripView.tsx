'use client';

import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/app/hooks/useAppDispatch';
import { startTrip } from '@/app/store/slices/driverSlice';
import { RootState } from '@/app/store';
import { MockMap } from './MockMap';

export function AcceptedTripView() {
  const dispatch = useAppDispatch();
  const acceptedTrip = useSelector((state: RootState) => state.driver.acceptedTrip);
  const driverStatus = useSelector((state: RootState) => state.driver.status);

  if (driverStatus !== 'accepted' || !acceptedTrip) {
    return null;
  }

  const handleStartTrip = () => {
    dispatch(startTrip());
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: 'var(--color-background)',
      }}
    >
      {/* Map Section */}
      <div className="flex-1 bg-gray-200 dark:bg-gray-700 relative">
        <MockMap showRoute={true} />

        {/* Status Chip */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '1.5rem',
            left: '1.5rem',
            right: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
            Trip Accepted
          </div>
          <div className="bg-white dark:bg-neutral-800 rounded-full p-2">
            <div className="w-6 h-6 rounded-full bg-lime-500 animate-pulse" />
          </div>
        </motion.div>
      </div>

      {/* Bottom Sheet */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        style={{
          backgroundColor: 'var(--color-background)',
          borderTop: '1px solid var(--color-border, #e5e7eb)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        {/* Rider Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
              <span className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                {acceptedTrip.rider.name[0]}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {acceptedTrip.rider.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                ★ {acceptedTrip.rider.rating.toFixed(1)}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.8c.22 1.394.278 3.118 0 4.8a1 1 0 01-.986.8H3a1 1 0 01-1-1V3z" />
                <path d="M15.863 4.487l1.023-1.023a2.828 2.828 0 014 4l-1.022 1.023m-2.96-2.96l2.828 2.829m1.414-1.414l1.023-1.023a2.828 2.828 0 10-4-4l-1.022 1.023" />
              </svg>
            </button>
            <button className="p-3 rounded-full bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V17a2 2 0 01-2 2h-1C9.716 19 3 12.284 3 4V3z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Location Info */}
        <div className="space-y-3 py-4 border-y border-gray-200 dark:border-neutral-800">
          <div className="flex gap-3">
            <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Pickup</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {acceptedTrip.pickupLocation}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Dropoff</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {acceptedTrip.dropoffLocation}
              </p>
            </div>
          </div>
        </div>

        {/* Fare */}
        <div className="flex items-center justify-between">
          <span className="text-gray-700 dark:text-gray-300">Estimated Fare</span>
          <span className="text-2xl font-bold text-lime-600 dark:text-lime-400">
            ${acceptedTrip.fare.toFixed(2)}
          </span>
        </div>

        {/* Start Trip Button */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            width: '100%',
          }}
        >
          <button
            onClick={handleStartTrip}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              fontWeight: '600',
              color: 'white',
              backgroundColor: '#22c55e',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            className="hover:bg-lime-600 dark:bg-lime-600 dark:hover:bg-lime-700"
          >
            Navigate to Pickup
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
