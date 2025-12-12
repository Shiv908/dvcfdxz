'use client';

import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/app/hooks/useAppDispatch';
import {
  setSearching,
  setIncomingRequest,
  updateLiveTracking,
  resetToIdle,
} from '@/app/store/slices/driverSlice';
import { RootState } from '@/app/store';
import { IncomingRequestModal } from './IncomingRequestModal';
import { AcceptedTripView } from './AcceptedTripView';
import { TripInProgressView } from './TripInProgressView';

export function DriverDashboard() {
  const dispatch = useAppDispatch();
  const driverStatus = useSelector((state: RootState) => state.driver.status);
  const isSearching = useSelector((state: RootState) => state.driver.isSearching);
  const acceptedTrip = useSelector((state: RootState) => state.driver.acceptedTrip);

  const handleToggleSearching = () => {
    if (isSearching) {
      dispatch(resetToIdle());
    } else {
      dispatch(setSearching(true));
    }
  };

  const handleSimulateIncomingRequest = () => {
    if (isSearching) {
      dispatch(
        setIncomingRequest({
          id: 'req_' + Date.now(),
          rider: {
            id: 'rider_1',
            name: 'Sarah Johnson',
            rating: 4.8,
          },
          pickupLocation: '123 Main St, Downtown',
          dropoffLocation: '456 Park Ave, Uptown',
          estimatedFare: 24.5,
          estimatedDuration: 15,
          countdown: 30,
        })
      );
    }
  };

  const handleSimulateProgress = () => {
    if (acceptedTrip) {
      dispatch(
        updateLiveTracking({
          currentLat: 40.7128,
          currentLng: -74.006,
          destinationLat: 40.7589,
          destinationLng: -73.9851,
          etaMinutes: 8,
          distanceRemaining: 2.5,
          route: [
            [40.7128, -74.006],
            [40.728, -73.98],
            [40.7589, -73.9851],
          ],
        })
      );
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 text-gray-900 dark:text-white">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white dark:bg-neutral-900 border-b border-gray-200 dark:border-neutral-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Driver Dashboard</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Status: <span className="font-semibold capitalize">{driverStatus}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={handleToggleSearching}
                className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                  isSearching
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-lime-500 hover:bg-lime-600 text-white'
                }`}
              >
                {isSearching ? 'Stop Searching' : 'Start Searching'}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 max-w-6xl mx-auto">
        {driverStatus === 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', paddingTop: '3rem', paddingBottom: '3rem' }}
          >
            <div className="inline-block p-6 bg-gray-100 dark:bg-neutral-800 rounded-full mb-6">
              <svg className="w-12 h-12 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Ready to work?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start searching to accept rides
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={handleToggleSearching}
                className="px-8 py-3 bg-lime-500 hover:bg-lime-600 text-white rounded-lg font-semibold"
              >
                Start Searching
              </button>
            </motion.div>
          </motion.div>
        )}

        {driverStatus === 'searching' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div className="text-center py-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                style={{
                  display: 'inline-block',
                  padding: '1.5rem',
                  backgroundColor: 'var(--bg-secondary, #f3f4f6)',
                  borderRadius: '9999px',
                  marginBottom: '1.5rem',
                }}
              >
                <svg className="w-8 h-8 text-lime-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </motion.div>
              <h2 className="text-2xl font-bold mb-2">Searching for rides...</h2>
              <p className="text-gray-600 dark:text-gray-400">Waiting for incoming requests</p>
            </div>

            {/* Simulate Request Button */}
            <div className="flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={handleSimulateIncomingRequest}
                  className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold text-sm"
                >
                  Simulate Incoming Request (Demo)
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {driverStatus === 'accepted' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={handleSimulateProgress}
                className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold text-sm"
              >
                Simulate Trip Start (Demo)
              </button>
            </motion.div>
          </motion.div>
        )}

        {driverStatus === 'completed' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', paddingTop: '3rem', paddingBottom: '3rem' }}
          >
            <div className="inline-block p-6 bg-green-100 dark:bg-green-900 rounded-full mb-6">
              <svg className="w-12 h-12 text-green-600 dark:text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Trip Completed!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Great job! Ready for the next ride?</p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={handleToggleSearching}
                className="px-8 py-3 bg-lime-500 hover:bg-lime-600 text-white rounded-lg font-semibold"
              >
                Start Searching Again
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Modals and Views */}
      <IncomingRequestModal />
      <AcceptedTripView />
      <TripInProgressView />
    </div>
  );
}
