import { BiometricPermission, BiometricType, Mfa } from '@/interfaces';

export type AuthState = {
  token?: string;
  isAuthenticated: boolean;
  isEnabledBiometric: boolean;
  biometricType?: BiometricType;
  isOnboarding: boolean;
  isOnboardingDegenArena: boolean;
  mfa: Mfa;
  mfaToken?: string;
  isDeletingMfa?: boolean;
  biometricPermission?: BiometricPermission;
  lastLogin?: number;
};

export type AuthStore = AuthState & {
  setIsAuthenticated: (authenticated: boolean) => void;
  setEnabledBiometric: (enable: boolean) => void;
  setBiometricType: (type: BiometricType) => void;
  setToken: (token: string) => void;
  setIsOnboarding: (isOnboarding: boolean) => void;
  setIsOnboardingDegenArena: (isOnboardingDegenArena: boolean) => void;
  setMfa: (mfa: Mfa) => void;
  deleteMfa: (id: string) => void;
  setMfaToken: (token: string) => void;
  setIsDeletingMfa: (isDeleting: boolean) => void;
  setBiometricPermission: (permission: BiometricPermission) => void;
  setLastLogin: (lastLogin: number) => void;
  clearAuth: () => void;
};
