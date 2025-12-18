export interface Channel {
  id: string;
  name: string;
  stage: string;
  profileId: string;
  phoneNumber?: string;
  status: 'authorized' | 'awaiting_auth' | 'error';
  qrCode?: string;
  addedAt: string;
}

export interface ChannelsState {
  channels: Channel[];
  loading: boolean;
  error: string | null;
}
