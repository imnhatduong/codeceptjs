export const SCREENS = {
  // Auth
  LOGIN: 'Login',
  REGISTER: 'Register',
  HOME: 'Home',

  // Onboarding
  WELCOME: 'Welcome',
  VERIFY_EMAIL_OTP: 'Verify Email OTP',

  // MFA
  SETUP_MFA: 'Setup MFA',
  SETUP_AUTHENTICATOR: 'Setup Authenticator',
  MFA_VERIFICATION: 'MFA Verification',

  // Biometric
  SETUP_BIOMETRIC: 'Setup Biometric',

  // Deposit
  DEPOSIT_TOKEN_SELECTION: 'Deposit Token Selection',
  DEPOSIT_TOKEN_WALLET_CONNECT: 'Deposit Token Connect Wallet',
  DEPOSIT_TOKEN_TRANSFER: 'Deposit Token Transfer',
  DEPOSIT_TOKEN_SUCCESS: 'Deposit Token Success',
} as const;
