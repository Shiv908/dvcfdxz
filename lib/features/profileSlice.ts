import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ProfileState {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  darkMode: boolean;
  online: boolean; // For driver dashboard
  stats: {
    trips: number;
    rating: number;
    earnings: number;
  };
}

const initialState: ProfileState = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 234 567 8900',
  darkMode: false,
  online: false,
  stats: {
    trips: 154,
    rating: 4.85,
    earnings: 3450.00,
  },
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<Partial<ProfileState>>) => {
      Object.assign(state, action.payload);
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    toggleOnline: (state) => {
      state.online = !state.online;
    },
  },
});

export const { updateProfile, toggleDarkMode, toggleOnline } = profileSlice.actions;
export default profileSlice.reducer;
