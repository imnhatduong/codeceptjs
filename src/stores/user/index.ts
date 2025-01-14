import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { create } from 'zustand';

import { UserState, UserStore } from './types';

const INITIAL_STATE: UserState = {};

export const useUserStore = create<UserStore>()(
  persist(
    set => ({
      ...INITIAL_STATE,
      setUser: user => set({ user }),
      setDefiUser: defiUser => set({ defiUser }),
      clearUser: () =>
        set({ user: undefined, defiUser: undefined, account: undefined }),
      setDefiWallets: wallets => set({ defiWallets: wallets }),
      setAccount: account => set({ account }),
    }),
    { name: 'user', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
