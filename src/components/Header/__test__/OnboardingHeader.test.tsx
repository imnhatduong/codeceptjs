import { render, screen, fireEvent } from 'test-utils';
import { OnboardingHeader } from '../OnboardingHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '@/stores';
import { SCREENS } from '@/constants';
import { getOnboardingProgress } from '@/utils';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: jest.fn(),
}));

jest.mock('@/stores', () => ({
  useAuthStore: jest.fn(),
}));

jest.mock('@/utils', () => ({
  getOnboardingProgress: jest.fn(),
}));

describe('OnboardingHeader', () => {
  const mockSetIsOnboarding = jest.fn();
  const mockGoBack = jest.fn();

  beforeEach(() => {
    (useSafeAreaInsets as jest.Mock).mockReturnValue({ top: 10 });
    (useAuthStore as jest.Mock).mockReturnValue({
      setIsOnboarding: mockSetIsOnboarding,
    });
    (getOnboardingProgress as jest.Mock).mockReturnValue(50);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderComponent = (routeName: string) => {
    render(
      <OnboardingHeader
        route={{ name: routeName }}
        navigation={{ goBack: mockGoBack } as any}
      />,
    );
  };

  test('renders back button when not in DISABLE_BACK_BUTTON screens', () => {
    renderComponent(SCREENS.HOME);
    expect(screen.getByTestId('back-button')).toBeTruthy();
  });

  test('does not render back button when in DISABLE_BACK_BUTTON screens', () => {
    renderComponent(SCREENS.SETUP_MFA);
    expect(screen.queryByTestId('back-button')).toBeFalsy();
  });

  test('renders skip button when in SHOW_SKIP_BUTTON screens', () => {
    renderComponent(SCREENS.FUNDING);
    expect(screen.getByTestId('skip-button')).toBeTruthy();
  });

  test('does not render skip button when not in SHOW_SKIP_BUTTON screens', () => {
    renderComponent(SCREENS.HOME);
    expect(screen.queryByTestId('skip-button')).toBeFalsy();
  });

  test('calls setIsOnboarding(false) when skip button is clicked', () => {
    renderComponent(SCREENS.FUNDING);
    fireEvent.press(screen.getByTestId('skip-button'));
    expect(mockSetIsOnboarding).toHaveBeenCalledWith(false);
  });

  test('renders progress bar', () => {
    renderComponent(SCREENS.HOME);
    const progressBar = screen.getByTestId('progress-bar');
    expect(progressBar).toBeTruthy();
  });
});
