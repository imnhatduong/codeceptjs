import { renderHook, act } from 'test-utils';
import { useFocusEffect } from '@react-navigation/native';
import { useDynamicClientAuthEvents } from '../useDynamicClientAuthEvents';
import { dynamicClient } from '@/services';
import { useKeyboardController } from 'react-native-keyboard-controller';
import { useAuth } from '../useAuth';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
}));

jest.mock('react-native-keyboard-controller', () => ({
  useKeyboardController: jest.fn(),
}));

jest.mock('../useAuth', () => ({
  useAuth: jest.fn(),
}));

jest.mock('@/services', () => ({
  dynamicClient: {
    ui: {
      on: jest.fn(),
      off: jest.fn(),
    },
    auth: {
      once: jest.fn(),
      off: jest.fn(),
    },
  },
}));

describe('useDynamicClientAuthEvents', () => {
  const setEnabledMock = jest.fn();
  const onLoginSuccessMock = jest.fn();

  beforeEach(() => {
    (useKeyboardController as jest.Mock).mockReturnValue({
      setEnabled: setEnabledMock,
    });
    (useAuth as jest.Mock).mockReturnValue({
      onLoginSuccess: onLoginSuccessMock,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should disable and enable keyboard provider on auth flow events', () => {
    renderHook(() => useDynamicClientAuthEvents());

    const focusEffectCallback = (useFocusEffect as jest.Mock).mock.calls[0][0];
    act(() => focusEffectCallback());

    expect(dynamicClient.ui.on).toHaveBeenCalledWith(
      'authFlowOpened',
      expect.any(Function),
    );
    expect(dynamicClient.ui.on).toHaveBeenCalledWith(
      'authFlowClosed',
      expect.any(Function),
    );
    expect(dynamicClient.auth.once).toHaveBeenCalledWith(
      'authSuccess',
      expect.any(Function),
    );

    const disableKeyboardProvider = dynamicClient.ui.on.mock.calls[0][1];
    const enableKeyboardProvider = dynamicClient.ui.on.mock.calls[1][1];
    const loginSuccessHandler = dynamicClient.auth.once.mock.calls[0][1];

    act(() => disableKeyboardProvider());
    expect(setEnabledMock).toHaveBeenCalledWith(false);

    act(() => enableKeyboardProvider());
    expect(setEnabledMock).toHaveBeenCalledWith(true);

    act(() => loginSuccessHandler());
    expect(setEnabledMock).toHaveBeenCalledWith(true);
    expect(onLoginSuccessMock).toHaveBeenCalled();
  });
});
