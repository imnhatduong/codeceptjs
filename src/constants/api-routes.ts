import { ENV } from './env-vars';
import qs from 'qs';

type QueryParam = Record<string, string | boolean | number | undefined>;

const getQueryParams = (queryParam: QueryParam) =>
  qs.stringify(queryParam, { addQueryPrefix: true, skipNulls: true });

export const API_ROUTES = {
  // Auth
  CREATE_USER_WITH_EMAIL: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/emailVerifications/create`,
  VERIFY_OTP_EMAIL: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/emailVerifications/signin`,
  RESEND_OTP_EMAIL: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/emailVerifications/retry`,

  // MFA
  REGISTER_MFA: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa/register/totp`,
  VERIFY_MFA: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa/auth/totp`,
  GET_MFA: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa`,
  DELETE_MFA: (id: string) =>
    `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/mfa/${id}`,

  // Assets
  GET_ASSET_TOKENS: (query?: string, chainId?: string) =>
    `/assets/search?query=${query}${chainId && `&chainId=${chainId}`}`,

  // Wallets
  CREATE_EMBEDDED_WALLETS: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users/embeddedWallets`,

  // User
  CREATE_USER: '/user',
  GET_TOKEN_DETAILS: (token: string) => `/assets/${token}`,
  ACCOUNT_PORTFOLIO: (evmAddress: string, solanaAddress: string) =>
    `/portfolio?evm_address=${evmAddress}&solana_address=${solanaAddress}`,
  DETAIL_PORTFOLIO: (evmAddress: string, solanaAddress: string) =>
    `/portfolio/details?evm_address=${evmAddress}&solana_address=${solanaAddress}`,
  CHART_PORTFOLIO: (evmAddress: string, solanaAddress: string) =>
    `/portfolio/chart?evm_address=${evmAddress}&solana_address=${solanaAddress}`,
  USER_PROFILE: `/sdk/${ENV.DYNAMIC_ENVIRONMENT_ID}/users`,
  USER_DEFI_PROFILE: '/user/profile',
  USER_TRANSACTIONS: ({
    assets,
    wallets,
    actionTypes,
    ...params
  }: {
    startDate?: string;
    endDate?: string;
    actionTypes?: string[];
    assets?: string[];
    wallets?: string[];
  }) =>
    `/user/actions${getQueryParams({ assets: assets?.join(','), wallets: wallets?.join(','), actionTypes: actionTypes?.join(','), ...params })}`,
  USER_DUST_THRESHOLD: '/user/dust-threshold/',

  // Wallets
  GET_WALLETS: `/user/wallets`,

  // Swap
  SWAP: '/quote/swap',
  GET_ROUTE_DETAIL: (routeId: string) => `/quote/${routeId}`,
  CACHE_ROUTE_DETAIL: (routeId: string) => `/quote/${routeId}/cache`,
};
