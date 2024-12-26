import { ENV } from './env-vars';

export const TERM_URL = {
  HELP: ENV.APP_DOMAIN,
  PRIVACY_POLICY: `${ENV.APP_DOMAIN}/privacy-policy`,
  TERMS_CONDITIONS: `${ENV.APP_DOMAIN}/terms-of-service`,
};
