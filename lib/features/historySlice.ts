import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Trip {
  id: string;
  date: string;
  status: 'completed' | 'cancelled' | 'upcoming';
  from: string;
  to: string;
  cost: number;
  rating?: number;
  driver: {
    name: string;
    vehicle: string;
    rating: number;
    image?: string;
  };
  distance?: string;
  duration?: string;
  routeImage?: string;
}

interface HistoryState {
  trips: Trip[];
  filter: 'all' | 'completed' | 'cancelled';
}

const initialState: HistoryState = {
  trips: [
    {
      id: '1',
      date: '2023-10-25T14:30:00',
      status: 'completed',
      from: '123 Main St',
      to: '456 Market St',
      cost: 24.50,
      rating: 5,
      driver: {
        name: 'John Doe',
        vehicle: 'Toyota Camry',
        rating: 4.8,
      },
      distance: '5.2 km',
      duration: '15 min'
    },
    {
      id: '2',
      date: '2023-10-24T09:15:00',
      status: 'cancelled',
      from: '789 Broadway',
      to: '101 1st Ave',
      cost: 0,
      driver: {
        name: 'Jane Smith',
        vehicle: 'Honda Civic',
        rating: 4.9,
      }
    },
    {
      id: '3',
      date: '2023-10-20T18:45:00',
      status: 'completed',
      from: 'Airport Terminal 1',
      to: 'Grand Hotel',
      cost: 45.00,
      rating: 4,
      driver: {
        name: 'Mike Johnson',
        vehicle: 'Tesla Model 3',
        rating: 4.9,
      },
      distance: '12.5 km',
      duration: '35 min'
    }
  ],
  filter: 'all',
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<'all' | 'completed' | 'cancelled'>) => {
      state.filter = action.payload;
    },
    rateTrip: (state, action: PayloadAction<{ tripId: string; rating: number }>) => {
      const trip = state.trips.find(t => t.id === action.payload.tripId);
      if (trip) {
        trip.rating = action.payload.rating;
      }
    },
  },
});

export const { setFilter, rateTrip } = historySlice.actions;
export default historySlice.reducer;
