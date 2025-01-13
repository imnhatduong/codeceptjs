export const SCREENS = {
  // Stack
  ROOT_STACK: 'RootStack',
  ONBOARDING_STACK: 'OnboardingStack',
  DASHBOARD_STACK: 'DashboardStack',
  MFA_STACK: 'MfaStack',
  DEPOSIT_STACK: 'Deposit',
  ASSET_STACK: 'AssetStack',
  SWAP_STACK: 'SwapStack',
  WITHDRAW_STACK: 'WithdrawStack',
  SECURITY_STACK: 'SecurityStack',

  // Auth
  LOGIN: 'Login',

  // Bottom tab
  BOTTOM_TAB: 'BottomTab',
  HOME: 'Home',
  DEGEN_ARENA: 'Degen Arena',
  SWAP_PLACEHOLDER: 'SwapPlaceholder',
  HISTORY: 'History',
  SETTINGS: 'Account',

  // Onboarding
  WELCOME: 'Welcome',
  VERIFY_EMAIL_OTP: 'VerifyEmailOTP',

  // MFA
  SETUP_MFA: 'Setup MFA',
  SETUP_AUTHENTICATOR: 'SetupAuthenticator',
  MFA_VERIFICATION: 'MFAVerification',

  // Biometric
  SETUP_BIOMETRIC: 'SetupBiometric',

  // Funding
  FUNDING: 'Funding',

  // Deposit
  DEPOSIT_TOKEN_SELECTION: 'DepositTokenSelection',
  DEPOSIT_TOKEN_WALLET_CONNECT: 'DepositTokenConnectWallet',
  DEPOSIT_TOKEN_TRANSFER: 'DepositTokenTransfer',
  DEPOSIT_TOKEN_SUCCESS: 'DepositTokenSuccess',

  // Swap
  SWAP_TOKEN: 'SwapToken',
  SWAP_IN_PROGRESS: 'SwapInProgress',

  // Asset
  ASSET_SEARCH: 'AssetSearch',
  ASSET_DETAILS: 'AssetDetails',

  // Settings
  WALLETS: 'Wallets',
  SECURITY: 'Security',
  ACCOUNT_DETAILS: 'AccountDetails',

  // Withdraw
  WITHDRAW_ASSET_SELECTION: 'WithdrawAssetSelection',
  WITHDRAW_DESTINATION: ' WithdrawDestination',
  WITHDRAW_PROGRESS: 'WithdrawProgress',
  WITHDRAW_COMPLETE: 'WithdrawComplete',
} as const;
