import { DefiUser, Wallet } from '@/interfaces';
import type { UserProfile } from '@dynamic-labs/types';
import { Account } from '@defi-app/sdk';

export type UserState = {
  user?: UserProfile;
  defiUser?: DefiUser;
  defiWallets?: Wallet[];
  account?: Account;
};

export type UserStore = UserState & {
  setUser: (user: UserProfile) => void;
  setDefiUser: (data: DefiUser) => void;
  clearUser: () => void;
  setDefiWallets: (wallets: Wallet[]) => void;
  setAccount: (account: Account) => void;
};
