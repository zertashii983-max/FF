import { Package, PaymentMethod, PaymentDetails } from './types';

export const PACKAGES: Package[] = [
  { id: 'pkg_basic', amount: 100, price: '$0.25', label: 'Starter' },
  { id: 'pkg_pro', amount: 500, price: '$1.20', label: 'Popular' },
  { id: 'pkg_elite', amount: 1000, price: '$2.35', label: 'Best Value' },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'jazzcash', name: 'JazzCash', icon: 'smartphone', color: 'bg-orange-600', available: true },
  { id: 'easypaisa', name: 'EasyPaisa', icon: 'smartphone', color: 'bg-green-600', available: false },
  { id: 'paypal', name: 'PayPal', icon: 'wallet', color: 'bg-blue-600', available: false },
  { id: 'card', name: 'Credit Card', icon: 'credit-card', color: 'bg-slate-600', available: false },
];

export const JAZZCASH_DETAILS: PaymentDetails = {
  provider: 'JazzCash',
  accountName: 'Muhammad Ahmed',
  accountNumber: '0321-9876543',
  qrCodeUrl: 'https://picsum.photos/200/200?random=jazzcash_qr',
};

export const MOCK_NAMES = [
  'DarkKiller', 'ProGamer99', 'FF_King', 'Ninja01', 'AlokFan', 
  'HeadshotMaster', 'BooyahBaby', 'SilentSniper', 'ShadowHunter', 'FF_Lover'
];

export const MOCK_REGIONS = ['IND', 'BR', 'EU', 'NA', 'SA', 'BD', 'PK'];