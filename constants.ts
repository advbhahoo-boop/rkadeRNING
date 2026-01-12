
export const APP_NAME = "RK AD REWARDS";
export const ADMIN_PHONE = "03133673899";
export const WHATSAPP_LINK = "https://wa.me/92316031955";

export const REFERRAL_BONUS_REFERRER = 50;
export const REFERRAL_BONUS_NEW_USER = 20;

export const SLABS = [
  { amount: 300, reward: 5 },
  { amount: 500, reward: 8 },
  { amount: 1000, reward: 15 },
  { amount: 1500, reward: 20 },
  { amount: 2000, reward: 30 },
  { amount: 5000, reward: 50 },
  { amount: 7000, reward: 70 },
  { amount: 10000, reward: 120 },
];

export const getRewardForDeposit = (amt: number): number => {
  const slab = SLABS.find(s => s.amount === amt);
  return slab ? slab.reward : 0;
};

export const INITIAL_SETTINGS = {
  maxAdsPerDay: 5,
  minWithdrawal: 400
};
