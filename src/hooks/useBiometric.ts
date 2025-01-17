import { useAuthStore } from '@/stores';
import { getBiometricType, validateBiometric } from '@/utils/biometric';
import { BiometricType } from '@/interfaces';

type Props = {
  type?: BiometricType;
  onSuccess: () => void;
  onError: () => void;
};

export const useBiometric = () => {
  const [biometricType, isAuthenticated, isEnabledBiometric, setBiometricType] =
    useAuthStore(state => [
      state.biometricType,
      state.isAuthenticated,
      state.isEnabledBiometric,
      state.setBiometricType,
    ]);

  const getBiometric = async () => {
    const type = await getBiometricType();

    if (type) {
      setBiometricType(type);
    }

    return type;
  };

  const biometricValidation = async ({ type, onSuccess, onError }: Props) => {
    const currentType = type || biometricType;
    if (isAuthenticated && isEnabledBiometric && currentType) {
      const isPassedBiometric = await validateBiometric(currentType);

      if (isPassedBiometric) {
        onSuccess();
      } else {
        onError();
      }
    }
    return;
  };

  return {
    getBiometric,
    biometricValidation,
  };
};
