import { configureStore } from '@reduxjs/toolkit';
import driverReducer from './slices/driverSlice';

export const store = configureStore({
  reducer: {
    driver: driverReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
