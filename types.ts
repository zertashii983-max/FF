export interface Package {
  id: string;
  amount: number;
  price: string;
  label: string;
}

export interface LiveFeedItem {
  id: string;
  username: string;
  region: string;
  amount: number;
  timestamp: string;
  avatarChar: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: 'smartphone' | 'credit-card' | 'globe' | 'wallet';
  color: string;
  available: boolean;
}

export interface PaymentDetails {
  provider: string;
  accountName: string;
  accountNumber: string;
  qrCodeUrl: string;
}