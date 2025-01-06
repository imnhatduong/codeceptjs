import { DefiUser, Wallet } from '@/interfaces';
import type { UserProfile } from '@dynamic-labs/types';

export type UserState = {
  user?: UserProfile;
  defiUser?: DefiUser;
  defiWallets?: Wallet[];
};

export type UserStore = UserState & {
  setUser: (user: UserProfile) => void;
  setDefiUser: (data: DefiUser) => void;
  clearUser: () => void;
  setDefiWallets: (wallets: Wallet[]) => void;
};
