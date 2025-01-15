import { UserProfile } from '@dynamic-labs/types';

export interface VerifiedCredential {
  address?: string;
  chain: string;
  id: string;
  name_service: Record<string, unknown>;
  public_identifier: string;
  wallet_name?: string;
  wallet_provider?: string;
  format: string;
  lastSelectedAt?: string;
  signInEnabled: boolean;
  wallet_properties?: {
    turnkeySubOrganizationId: string;
    turnkeyHDWalletId: string;
    isAuthenticatorAttached: boolean;
    turnkeyUserId: string;
    isSessionKeyCompatible: boolean;
    version: string;
  };
  email?: string;
}

export interface User {
  id: string;
  projectEnvironmentId: string;
  verifiedCredentials: VerifiedCredential[];
  lastVerifiedCredentialId: string;
  sessionId: string;
  email: string;
  firstVisit: string;
  lastVisit: string;
  newUser: boolean;
  metadata: Record<string, unknown>;
  mfaBackupCodeAcknowledgement: null | string;
}

// TODO: Add more fields if needed
export interface UserProfileResponse extends UserProfile {
  country?: string;
  username?: string;
  phoneNumber?: string;
  lists?: string[];
  firstVisit: string;
  lastVisit: string;
  id?: string;
}

export interface CreateMfaResponse {
  id: string;
  secret: string;
  uri: string;
  type: string;
}

export interface DefiUser {
  slippage: number | null;
  dustThreshold: number;
  referralCode: string;
  solanaTxMode: string;
}

export interface MfaDevice {
  id: string;
  default: boolean;
  createdAt: string;
  type: string;
  verified: boolean;
  verifiedAt: string;
}

export interface Mfa {
  count: number;
  devices: MfaDevice[];
}
