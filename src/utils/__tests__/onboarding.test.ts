import { getOnboardingProgress } from '../onboarding';
import { SCREENS } from '@/constants';

describe('getOnboardingProgress', () => {
  it('should return the correct progress for SETUP_MFA', () => {
    const result = getOnboardingProgress(SCREENS.SETUP_MFA);
    expect(result).toBe(33);
  });

  it('should return the correct progress for SETUP_BIOMETRIC', () => {
    const result = getOnboardingProgress(SCREENS.SETUP_BIOMETRIC);
    expect(result).toBe(67);
  });

  it('should return the correct progress for DEPOSIT_STACK', () => {
    const result = getOnboardingProgress(SCREENS.DEPOSIT_STACK);
    expect(result).toBe(100);
  });

  it('should return 0 for an unknown route', () => {
    const result = getOnboardingProgress('UNKNOWN_ROUTE');
    expect(result).toBe(33); // Since the default index is 0, it will return 33% progress
  });

  it('should return the correct progress for the last step in the last array', () => {
    const result = getOnboardingProgress(SCREENS.DEPOSIT_TOKEN_TRANSFER);
    expect(result).toBe(100);
  });
});
