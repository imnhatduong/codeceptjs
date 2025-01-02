import { User } from './user';

export interface CreateUserResponse {
  email: string;
  verificationUUID: string;
}

export interface VerifyWithEmailPayload {
  verificationToken: string;
  verificationUUID: string;
}

export interface VerifyWithEmailResponse {
  expiresAt: number;
  jwt: string;
  minifiedJwt: string;
  user: User;
}

export interface VerifyMFAPayload {
  id: string;
  code: string;
}

export interface ResendOTPEmailPayload {
  email: string;
  verificationUUID: string;
}

export enum BiometricPermission {
  DENIED = 'DENIED',
  GRANTED = 'GRANTED',
  UNDETERMINED = 'UNDETERMINED',
}
