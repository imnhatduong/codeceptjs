import { ENV } from './env-vars';

export const API_ROUTES = {
  // Auth
  CREATE_USER_WITH_EMAIL: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/emailVerifications/create`,
  VERIFY_OTP_EMAIL: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/emailVerifications/signin`,
  RESEND_OTP_EMAIL: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/emailVerifications/retry`,

  // MFA
  REGISTER_MFA: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa/register/totp`,
  VERIFY_MFA: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa/auth/totp`,
  GET_MFA: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa`,
};
