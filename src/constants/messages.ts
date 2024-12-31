export const ERROR_MESSAGES = {
  DEFAULT: 'Something went wrong. Please try again later.',
  INVALID_OTP: 'Verification failed. Please try again.',
  INVALID_EMAIL: 'Email is not valid. Please try again.',

  // Dynamic client error
  DYNAMIC_INVALID_EMAIL: 'Email is not valid',
  DYNAMIC_INVALID_OTP: 'EmailVerificationError',
};

export const ERROR_CODE = {
  WRONG_OTP_EMAIL: 'wrong_email_verification_token',
};

export const ERROR_MESSAGE_MAPPING = {
  [ERROR_CODE.WRONG_OTP_EMAIL]:
    'The code you entered is incorrect. Please try again.',
  [ERROR_MESSAGES.DYNAMIC_INVALID_EMAIL]: ERROR_MESSAGES.INVALID_EMAIL,
  [ERROR_MESSAGES.DYNAMIC_INVALID_OTP]: ERROR_MESSAGES.INVALID_OTP,
};
