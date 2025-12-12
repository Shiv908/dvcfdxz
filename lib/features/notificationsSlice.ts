import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'alert' | 'success';
  time: string;
  read: boolean;
}

interface NotificationsState {
  items: Notification[];
}

const initialState: NotificationsState = {
  items: [
    {
      id: '1',
      title: 'Ride Invitation',
      message: 'You have been invited to join a ride with Alice.',
      type: 'info',
      time: '2023-10-26T10:00:00',
      read: false,
    },
    {
      id: '2',
      title: 'Safety Alert',
      message: 'Heavy traffic reported on your usual route.',
      type: 'alert',
      time: '2023-10-26T08:30:00',
      read: false,
    },
    {
      id: '3',
      title: 'Payment Successful',
      message: 'Your payment for the last trip was processed.',
      type: 'success',
      time: '2023-10-25T15:00:00',
      read: true,
    }
  ],
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.items.find(n => n.id === action.payload);
      if (notification) {
        notification.read = true;
      }
    },
    markAllAsRead: (state) => {
      state.items.forEach(n => n.read = true);
    },
  },
});

export const { markAsRead, markAllAsRead } = notificationsSlice.actions;
export default notificationsSlice.reducer;
