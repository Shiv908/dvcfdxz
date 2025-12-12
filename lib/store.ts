import { configureStore } from '@reduxjs/toolkit';
import historyReducer from './features/historySlice';
import notificationsReducer from './features/notificationsSlice';
import walletReducer from './features/walletSlice';
import profileReducer from './features/profileSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      history: historyReducer,
      notifications: notificationsReducer,
      wallet: walletReducer,
      profile: profileReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
