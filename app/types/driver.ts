export type DriverStatus = 
  | 'idle' 
  | 'searching' 
  | 'incoming_request' 
  | 'accepted' 
  | 'in_progress' 
  | 'completed';

export interface RiderInfo {
  id: string;
  name: string;
  rating: number;
  avatar?: string;
}

export interface IncomingRequest {
  id: string;
  rider: RiderInfo;
  pickupLocation: string;
  dropoffLocation: string;
  estimatedFare: number;
  estimatedDuration: number;
  countdown: number;
}

export interface AcceptedTrip {
  id: string;
  rider: RiderInfo;
  pickupLocation: string;
  dropoffLocation: string;
  fare: number;
  status: 'accepted' | 'in_progress' | 'completed';
  arrivedAtPickup?: boolean;
  startedTrip?: boolean;
}

export interface LiveTracking {
  currentLat: number;
  currentLng: number;
  destinationLat: number;
  destinationLng: number;
  etaMinutes: number;
  distanceRemaining: number;
  route: Array<[number, number]>;
}

export interface DriverState {
  status: DriverStatus;
  incomingRequest?: IncomingRequest;
  acceptedTrip?: AcceptedTrip;
  liveTracking?: LiveTracking;
  isSearching: boolean;
  currentRequestId?: string;
}
