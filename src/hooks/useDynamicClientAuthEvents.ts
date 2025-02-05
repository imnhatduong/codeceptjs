import { useKeyboardController } from 'react-native-keyboard-controller';
import { useAuth } from './useAuth';
import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { dynamicClient } from '@/services';

export const useDynamicClientAuthEvents = () => {
  const { setEnabled } = useKeyboardController();
  const { onLoginSuccess } = useAuth();

  const handleDisableKeyboardProvider = useCallback(() => {
    setEnabled(false);
  }, [setEnabled]);

  const handleEnableKeyboardProvider = useCallback(() => {
    setEnabled(true);
  }, [setEnabled]);

  const handleLoginSuccess = useCallback(async () => {
    handleEnableKeyboardProvider();
    await onLoginSuccess();
  }, [handleEnableKeyboardProvider, onLoginSuccess]);

  useFocusEffect(
    useCallback(() => {
      // Disable the keyboard provider since it conflict with ui from dynamic, otherwise the keyboard will hide the otp input
      dynamicClient.ui.on('authFlowOpened', handleDisableKeyboardProvider);
      dynamicClient.ui.on('authFlowClosed', handleEnableKeyboardProvider);
      dynamicClient.auth.once('authSuccess', handleLoginSuccess);

      return () => {
        dynamicClient.auth.off('authSuccess', handleLoginSuccess);
        dynamicClient.ui.off('authFlowOpened', handleDisableKeyboardProvider);
        dynamicClient.ui.off('authFlowClosed', handleEnableKeyboardProvider);
      };
    }, [
      handleDisableKeyboardProvider,
      handleEnableKeyboardProvider,
      handleLoginSuccess,
    ]),
  );
};
