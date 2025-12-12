import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  description: string;
  type: 'payment' | 'refund' | 'topup';
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal';
  last4?: string;
  label: string;
  isDefault: boolean;
}

interface WalletState {
  balance: number;
  transactions: Transaction[];
  paymentMethods: PaymentMethod[];
}

const initialState: WalletState = {
  balance: 150.00,
  transactions: [
    {
      id: '1',
      date: '2023-10-25T14:45:00',
      amount: -24.50,
      description: 'Trip to 456 Market St',
      type: 'payment',
    },
    {
      id: '2',
      date: '2023-10-20T19:30:00',
      amount: -45.00,
      description: 'Trip to Grand Hotel',
      type: 'payment',
    },
    {
      id: '3',
      date: '2023-10-15T10:00:00',
      amount: 200.00,
      description: 'Wallet Top-up',
      type: 'topup',
    }
  ],
  paymentMethods: [
    {
      id: '1',
      type: 'card',
      last4: '4242',
      label: 'Visa ending in 4242',
      isDefault: true,
    },
    {
      id: '2',
      type: 'paypal',
      label: 'john.doe@example.com',
      isDefault: false,
    }
  ],
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    addPaymentMethod: (state, action: PayloadAction<PaymentMethod>) => {
      state.paymentMethods.push(action.payload);
    },
    setDefaultPaymentMethod: (state, action: PayloadAction<string>) => {
      state.paymentMethods.forEach(pm => {
        pm.isDefault = pm.id === action.payload;
      });
    },
  },
});

export const { addPaymentMethod, setDefaultPaymentMethod } = walletSlice.actions;
export default walletSlice.reducer;
