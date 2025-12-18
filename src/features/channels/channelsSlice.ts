import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Channel, ChannelsState } from './types';

const initialState: ChannelsState = {
  channels: [
    {
      id: '268',
      name: 'Канал 268',
      stage: 'Воронка\nНеразобранное',
      profileId: '4234234324',
      status: 'awaiting_auth',
      addedAt: new Date().toISOString(),
    },
    {
      id: '270',
      name: 'Канал 270',
      stage: 'Воронка\nНеразобранное',
      profileId: '8923473244',
      status: 'authorized',
      addedAt: new Date().toISOString(),
    },
    {
      id: '278',
      name: 'Канал 278',
      stage: 'Воронка\nНеразобранное',
      profileId: '5436456456',
      status: 'awaiting_auth',
      addedAt: new Date().toISOString(),
    },
  ],
  loading: false,
  error: null,
};

const channelsSlice = createSlice({
  name: 'channels',
  initialState,
  reducers: {
    addChannel: (state, action: PayloadAction<Channel>) => {
      state.channels.push(action.payload);
    },
    updateChannel: (state, action: PayloadAction<Channel>) => {
      const index = state.channels.findIndex(ch => ch.id === action.payload.id);
      if (index !== -1) {
        state.channels[index] = action.payload;
      }
    },
    deleteSession: (state, action: PayloadAction<string>) => {
      const index = state.channels.findIndex(ch => ch.id === action.payload);
      if (index !== -1) {
        state.channels[index].status = 'awaiting_auth';
        state.channels[index].qrCode = undefined;
      }
    },
    deleteChannel: (state, action: PayloadAction<string>) => {
      state.channels = state.channels.filter(ch => ch.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addChannel,
  updateChannel,
  deleteSession,
  deleteChannel,
  setLoading,
  setError
} = channelsSlice.actions;

export default channelsSlice.reducer;
