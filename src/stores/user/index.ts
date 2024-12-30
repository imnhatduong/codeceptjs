import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { create } from 'zustand';

import { UserState, UserStore } from './types';

export const INITIAL_USER_STATE: UserState = {
  isEnabledBiometric: false,
};

export const useUserStore = create<UserStore>()(
  persist(
    set => ({
      ...INITIAL_USER_STATE,
      setUser: user => set({ user }),
      clearUser: () => set({ user: undefined }),
      setEnabledBiometric: enable => set({ isEnabledBiometric: enable }),
    }),
    { name: 'user', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
