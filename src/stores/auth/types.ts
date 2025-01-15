import { BiometricPermission, Mfa } from '@/interfaces';
import * as LocalAuthentication from 'expo-local-authentication';

export type AuthState = {
  token?: string;
  isAuthenticated: boolean;
  isEnabledBiometric: boolean;
  isPassedBiometric?: boolean;
  biometricType: LocalAuthentication.AuthenticationType | undefined;
  biometricPermission: BiometricPermission;
  isOnboarding: boolean;
  mfa: Mfa;
  mfaToken?: string;
  isDeletingMfa?: boolean;
};

export type AuthStore = AuthState & {
  setEnabledBiometric: (enable: boolean) => void;
  setIsAuthenticated: (authenticated: boolean) => void;
  setBiometricType: (
    type: LocalAuthentication.AuthenticationType | undefined,
  ) => void;
  setToken: (token: string) => void;
  validateBiometric: (
    type: LocalAuthentication.AuthenticationType,
  ) => Promise<void>;
  checkAvailableBiometric: () => Promise<void>;
  setBiometricPermission: (permission: BiometricPermission) => void;
  setIsPassedBiometric: (isPassed: boolean) => void;
  signOut: () => void;
  setIsOnboarding: (isOnboarding: boolean) => void;
  setMfa: (mfa: Mfa) => void;
  deleteMfa: (id: string) => void;
  setMfaToken: (token: string) => void;
  setIsDeletingMfa: (isDeleting: boolean) => void;
};

export type BiometricsInfo = {
  title: string;
  desc?: string;
};

export type BiometricMaps = {
  [K in LocalAuthentication.AuthenticationType]?: BiometricsInfo;
};
