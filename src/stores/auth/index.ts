import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { shallow } from 'zustand/shallow';

import { createWithEqualityFn } from 'zustand/traditional';

import { AuthState, AuthStore } from './types';
import { BiometricPermission } from '@/interfaces';

const INITIAL_STATE: AuthState = {
  isEnabledBiometric: false,
  biometricType: undefined,
  isAuthenticated: false,
  token: undefined,
  isOnboarding: false,
  mfa: {
    count: 0,
    devices: [],
  },
  mfaToken: undefined,
  isDeletingMfa: false,
  biometricPermission: BiometricPermission.UNDETERMINED,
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
