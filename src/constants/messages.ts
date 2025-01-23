export const ERROR_MESSAGES = {
  DEFAULT: 'Something went wrong. Please try again later.',
  REQUIRED: (ariaLabel: string) => `${ariaLabel} is required`,
  INVALID_OTP: 'Verification failed. Please try again.',
  INVALID_EMAIL: 'Invalid email address',
  REQUEST_TIMEOUT: 'Request timed out',
  EXCEED_EMAIL_VERIFICATION_ATTEMPTS:
    'Too many email verification attempts. Please try again later',

  // Dynamic client error
  DYNAMIC_INVALID_EMAIL: 'Email is not valid',
  DYNAMIC_EMAIL_PROVIDER_ERROR: 'EmailProviderError',
  DYNAMIC_INVALID_OTP: 'EmailVerificationError',
  DYNAMIC_EXCEED_EMAIL_VERIFICATION_ATTEMPTS:
    'Too many email verification attempts, please try again later',
};

export const ERROR_CODE = {
  WRONG_OTP_EMAIL: 'wrong_email_verification_token',
};

export const ERROR_MESSAGE_MAPPING = {
  [ERROR_CODE.WRONG_OTP_EMAIL]:
    'The code you entered is incorrect. Please try again.',
  [ERROR_MESSAGES.DYNAMIC_INVALID_EMAIL]: ERROR_MESSAGES.INVALID_EMAIL,
  [ERROR_MESSAGES.DYNAMIC_EMAIL_PROVIDER_ERROR]: ERROR_MESSAGES.INVALID_EMAIL,
  [ERROR_MESSAGES.DYNAMIC_INVALID_OTP]: ERROR_MESSAGES.INVALID_OTP,
  [ERROR_MESSAGES.REQUEST_TIMEOUT]: ERROR_MESSAGES.REQUEST_TIMEOUT,
  [ERROR_MESSAGES.DYNAMIC_EXCEED_EMAIL_VERIFICATION_ATTEMPTS]:
    ERROR_MESSAGES.EXCEED_EMAIL_VERIFICATION_ATTEMPTS,
};
