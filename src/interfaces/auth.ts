import { User } from './user';

export interface CreateUserResponse {
  email: string;
  verificationUUID: string;
}

export interface VerifyWithEmailPayload {
  verificationToken: string;
  verificationUUID: string;
}

export interface VerifyMfaResponse {
  expiresAt: number;
  jwt: string;
  mfaToken: string;
  minifiedJwt: string;
  user: User;
}

export interface VerifyMFAPayload {
  id?: string;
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

export enum BiometricType {
  FACE_ID = 'Face ID',
  TOUCH_ID = 'Touch ID',
  FACE_RECOGNITION = 'Face recognition',
  FINGERPRINT = 'Fingerprint',
  IRIS = 'Iris',
  BIOMETRIC = 'Biometric',
}
