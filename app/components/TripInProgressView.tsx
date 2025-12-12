'use client';

import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/app/hooks/useAppDispatch';
import { completeTrip } from '@/app/store/slices/driverSlice';
import { RootState } from '@/app/store';
import { MockMap } from './MockMap';

export function TripInProgressView() {
  const dispatch = useAppDispatch();
  const acceptedTrip = useSelector((state: RootState) => state.driver.acceptedTrip);
  const liveTracking = useSelector((state: RootState) => state.driver.liveTracking);
  const driverStatus = useSelector((state: RootState) => state.driver.status);

  if (driverStatus !== 'in_progress' || !acceptedTrip) {
    return null;
  }

  const handleEndTrip = () => {
    dispatch(completeTrip());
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
        <MockMap showRoute={true} animated={true} />

        {/* Top Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            inset: '0px',
            top: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            color: 'white',
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-90">In Progress</p>
              <h2 className="text-2xl font-bold">Trip to {acceptedTrip.dropoffLocation}</h2>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
              style={{
                width: '2rem',
                height: '2rem',
                borderRadius: '50%',
                border: '2px solid white',
                borderTopColor: 'transparent',
              }}
            />
          </div>

          {/* ETA and Distance */}
          {liveTracking && (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-white/20 backdrop-blur rounded-lg px-3 py-2">
                <p className="text-xs opacity-75">ETA</p>
                <p className="text-lg font-semibold">{liveTracking.etaMinutes} min</p>
              </div>
              <div className="bg-white/20 backdrop-blur rounded-lg px-3 py-2">
                <p className="text-xs opacity-75">Distance</p>
                <p className="text-lg font-semibold">{liveTracking.distanceRemaining} km</p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Floating Rider Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            bottom: '1.5rem',
            left: '1.5rem',
            right: '1.5rem',
            backgroundColor: 'var(--color-background)',
            borderRadius: '1rem',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            padding: '1rem',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                  {acceptedTrip.rider.name[0]}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                  {acceptedTrip.rider.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  ★ {acceptedTrip.rider.rating.toFixed(1)}
                </p>
              </div>
            </div>
            <button className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.8c.22 1.394.278 3.118 0 4.8a1 1 0 01-.986.8H3a1 1 0 01-1-1V3z" />
                <path d="M15.863 4.487l1.023-1.023a2.828 2.828 0 014 4l-1.022 1.023m-2.96-2.96l2.828 2.829m1.414-1.414l1.023-1.023a2.828 2.828 0 10-4-4l-1.022 1.023" />
              </svg>
            </button>
          </div>

          <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-neutral-700">
            <button className="flex-1 text-xs font-medium py-2 rounded-lg bg-gray-100 dark:bg-neutral-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-600">
              Chat
            </button>
            <button className="flex-1 text-xs font-medium py-2 rounded-lg bg-gray-100 dark:bg-neutral-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-600">
              Support
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Action Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        style={{
          backgroundColor: 'var(--color-background)',
          borderTop: '1px solid #e5e7eb',
          padding: '1.5rem',
        }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            width: '100%',
          }}
        >
          <button
            onClick={handleEndTrip}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              fontWeight: '600',
              color: 'white',
              backgroundColor: '#ef4444',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            className="hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700"
          >
            End Trip
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
