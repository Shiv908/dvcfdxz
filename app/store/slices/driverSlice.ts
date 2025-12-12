import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DriverState, DriverStatus, IncomingRequest, AcceptedTrip, LiveTracking } from '@/app/types/driver';

const initialState: DriverState = {
  status: 'idle',
  isSearching: false,
};

export const driverSlice = createSlice({
  name: 'driver',
  initialState,
  reducers: {
    setStatus: (state, action: PayloadAction<DriverStatus>) => {
      state.status = action.payload;
    },
    setSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload;
      if (action.payload) {
        state.status = 'searching';
      }
    },
    setIncomingRequest: (state, action: PayloadAction<IncomingRequest>) => {
      state.status = 'incoming_request';
      state.incomingRequest = action.payload;
      state.currentRequestId = action.payload.id;
    },
    clearIncomingRequest: (state) => {
      state.incomingRequest = undefined;
      state.currentRequestId = undefined;
      if (state.status === 'incoming_request') {
        state.status = 'searching';
      }
    },
    acceptRequest: (state, action: PayloadAction<AcceptedTrip>) => {
      state.status = 'accepted';
      state.acceptedTrip = action.payload;
      state.incomingRequest = undefined;
    },
    startTrip: (state) => {
      state.status = 'in_progress';
      if (state.acceptedTrip) {
        state.acceptedTrip.status = 'in_progress';
        state.acceptedTrip.startedTrip = true;
      }
    },
    updateLiveTracking: (state, action: PayloadAction<LiveTracking>) => {
      state.liveTracking = action.payload;
    },
    completeTrip: (state) => {
      state.status = 'completed';
      if (state.acceptedTrip) {
        state.acceptedTrip.status = 'completed';
      }
    },
    resetToIdle: (state) => {
      state.status = 'idle';
      state.incomingRequest = undefined;
      state.acceptedTrip = undefined;
      state.liveTracking = undefined;
      state.isSearching = false;
      state.currentRequestId = undefined;
    },
    updateCountdown: (state, action: PayloadAction<number>) => {
      if (state.incomingRequest) {
        state.incomingRequest.countdown = action.payload;
      }
    },
    declineRequest: (state) => {
      state.incomingRequest = undefined;
      state.currentRequestId = undefined;
      state.status = 'searching';
    },
  },
});

export const {
  setStatus,
  setSearching,
  setIncomingRequest,
  clearIncomingRequest,
  acceptRequest,
  startTrip,
  updateLiveTracking,
  completeTrip,
  resetToIdle,
  updateCountdown,
  declineRequest,
} = driverSlice.actions;

export default driverSlice.reducer;
