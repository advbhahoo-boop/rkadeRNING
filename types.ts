
export type TransactionStatus = 'pending' | 'approved' | 'rejected';
export type TransactionType = 'deposit' | 'withdrawal' | 'referral_bonus';

export interface User {
  id: string;
  name: string;
  phone: string;
  password?: string;
  securityQ1: string; // Favorite person
  securityQ2: string; // Childhood nickname
  role: 'user' | 'admin';
  balance: number;
  depositStatus: 'unpaid' | 'pending' | 'active';
  depositAmount: number;
  adsWatchedToday: number;
  lastAdDate: string; // YYYY-MM-DD
  joinedAt: number;
  referralCode: string;
  referredBy?: string;
  referralsCount: number;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  type: TransactionType;
  txId?: string; // For deposits
  method?: string; // For withdrawals
  accountNumber?: string; // For withdrawals
  timestamp: number;
  status: TransactionStatus;
}

export interface SystemSettings {
  maxAdsPerDay: number;
  minWithdrawal: number;
}
