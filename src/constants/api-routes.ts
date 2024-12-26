import { ENV } from './env-vars';

export const API_ROUTES = {
  // Auth
  GET_MFA: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa/register/totp`,
};
