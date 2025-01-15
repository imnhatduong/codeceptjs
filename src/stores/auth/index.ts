import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { create } from 'zustand';
import * as LocalAuthentication from 'expo-local-authentication';

import { AuthState, AuthStore, BiometricMaps } from './types';
import { BiometricPermission } from '@/interfaces';

const INITIAL_STATE: AuthState = {
  isEnabledBiometric: false,
  biometricType: undefined,
  isAuthenticated: false,
  isPassedBiometric: false,
  token: undefined,
  biometricPermission: BiometricPermission.UNDETERMINED,
  isOnboarding: false,
  mfa: {
    count: 0,
    devices: [],
  },
  mfaToken: undefined,
  isDeletingMfa: false,
};

export const biometricMaps: BiometricMaps = {
  [LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION]: {
    title: 'Defi needs to use Face recognition to unlock the app.',
  },
  [LocalAuthentication.AuthenticationType.FINGERPRINT]: {
    title: 'Defi needs to use Fingerprint to unlock the app.',
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    set => ({
      ...INITIAL_STATE,
      setEnabledBiometric: enable => set({ isEnabledBiometric: enable }),
      setIsAuthenticated: isAuthenticated => set({ isAuthenticated }),
      setBiometricType: type => set({ biometricType: type }),
      setToken: token => set({ token }),
      checkAvailableBiometric: async () => {
        const types =
          await LocalAuthentication.supportedAuthenticationTypesAsync();
        if (types && types.length) {
          let type;

          if (
            types.find(
              it =>
                it ===
                LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
            )
          ) {
            type = LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION;
          } else if (
            types.find(
              it => it === LocalAuthentication.AuthenticationType.FINGERPRINT,
            )
          ) {
            type = LocalAuthentication.AuthenticationType.FINGERPRINT;
          }

          if (type) {
            return set({ biometricType: type });
          }
        }
      },
      validateBiometric: async (
        type: LocalAuthentication.AuthenticationType,
      ) => {
        const biometricInfo = biometricMaps[type];

        try {
          const results = await LocalAuthentication.authenticateAsync({
            promptMessage: biometricInfo?.title,
            fallbackLabel: biometricInfo?.desc,
          });

          if (results.success) {
            set({ isPassedBiometric: true });
          } else if (
            results.error === 'user_cancel' ||
            results.error === 'system_cancel' ||
            results.error === 'app_cancel'
          ) {
            set({ isPassedBiometric: false });
          }
        } catch (error) {
          set({ isPassedBiometric: false });
        }
      },
      setBiometricPermission: permission =>
        set({ biometricPermission: permission }),
      setIsPassedBiometric: isPassedBiometric => set({ isPassedBiometric }),
      signOut: () => {
        set({ ...INITIAL_STATE });
      },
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
    }),
    { name: 'auth', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
