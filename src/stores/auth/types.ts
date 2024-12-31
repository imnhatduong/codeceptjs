import * as LocalAuthentication from 'expo-local-authentication';

export type AuthState = {
  token?: string;
  isAuthenticated: boolean;
  isEnabledBiometric: boolean;
  biometricType: LocalAuthentication.AuthenticationType | undefined;
};

export type AuthStore = AuthState & {
  setEnabledBiometric: (enable: boolean) => void;
  setIsAuthenticated: (authenticated: boolean) => void;
  setBiometricType: (
    type: LocalAuthentication.AuthenticationType | undefined,
  ) => void;
  setToken: (token: string) => void;
};
