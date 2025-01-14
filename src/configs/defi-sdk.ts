import { ENV } from '@/constants';
import { DefiAppSDK, Environment } from '@defi-app/sdk';

export const defiSdk = new DefiAppSDK({
  apiUrl: ENV.API_ENDPOINT,
  environment: ENV.ENVIRONMENT as Environment,
  rpId: '',
});
