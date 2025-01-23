import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { shallow } from 'zustand/shallow';

import { createWithEqualityFn } from 'zustand/traditional';

import { AuthState, AuthStore } from './types';

const INITIAL_STATE: AuthState = {
  isEnabledBiometric: false,
  isAuthenticated: false,
  token: undefined,
  isOnboarding: false,
  isOnboardingDegenArena: false,
  mfa: {
    count: 0,
    devices: [],
  },
  mfaToken: undefined,
  isDeletingMfa: false,
  lastLogin: undefined,
};

export const useAuthStore = createWithEqualityFn<AuthStore>()(
  persist(
    set => ({
      ...INITIAL_STATE,
      setIsAuthenticated: isAuthenticated => set({ isAuthenticated }),
      setEnabledBiometric: enable => set({ isEnabledBiometric: enable }),
      setBiometricType: type => set({ biometricType: type }),
      setToken: token => set({ token }),

      setIsOnboarding: isOnboarding => set({ isOnboarding }),
      setIsOnboardingDegenArena: isOnboardingDegenArena =>
        set({ isOnboardingDegenArena }),
      setMfa: mfa => set({ mfa }),
      deleteMfa: id =>
        set(state => ({
          mfa: {
            count: state.mfa.count - 1,
            devices: state.mfa.devices.filter(it => it.id !== id),
          },
        })),
      setMfaToken: mfaToken => set({ mfaToken }),
      setIsDeletingMfa: isDeleting => set({ isDeletingMfa: isDeleting }),
      setLastLogin: lastLogin => set({ lastLogin }),
      setBiometricPermission: biometricPermission =>
        set({ biometricPermission }),
      clearAuth: () => {
        set({ ...INITIAL_STATE });
      },
    }),
    { name: 'auth', storage: createJSONStorage(() => AsyncStorage) },
  ),
  shallow,
);
