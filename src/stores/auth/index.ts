import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { create } from 'zustand';

import { AuthState, AuthStore } from './types';

const INITIAL_STATE: AuthState = {
  isEnabledBiometric: false,
  biometricType: undefined,
  isAuthenticated: false,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    set => ({
      ...INITIAL_STATE,
      setEnabledBiometric: enable => set({ isEnabledBiometric: enable }),
      setIsAuthenticated: isAuthenticated => set({ isAuthenticated }),
      setBiometricType: type => set({ biometricType: type }),
      setToken: token => set({ token }),
    }),
    { name: 'auth', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
