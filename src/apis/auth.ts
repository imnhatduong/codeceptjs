import { useMutation, useQuery } from '@tanstack/react-query';
import { SocialProvider } from '@dynamic-labs/client';
import { useShallow } from 'zustand/react/shallow';

// Constants
import { API_ROUTES, ERROR_MESSAGE_MAPPING, QUERY_KEY } from '@/constants';

// Interfaces
import { DefiUser, Mfa, VerifyMFAPayload } from '@/interfaces';

// Logic
import { dynamicHttpClient, httpClient } from '@/services/http-client';
import { dynamicClient } from '@/services/dynamic/client';
import { getErrorMessage } from '@/utils/get-error-messages';

// Stores
import { useUserStore } from '@/stores';

export const useVerifyMFA = (onSuccess?: () => void) => {
  const { error, ...rest } = useMutation({
    mutationFn: async (payload: VerifyMFAPayload) =>
      dynamicHttpClient.post(API_ROUTES.VERIFY_MFA, {
        ...payload,
        createMfaToken: {
          singleUse: true,
        },
      }),
    onSuccess,
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useRegisterMFA = () =>
  useQuery({
    enabled: false,
    queryKey: [QUERY_KEY.MFA],
    queryFn: async () =>
      await dynamicHttpClient.get<Mfa>(API_ROUTES.REGISTER_MFA),
  });

export const useGetMFA = () =>
  useQuery({
    enabled: false,
    queryKey: [QUERY_KEY.MFA_LIST],
    queryFn: async () => await dynamicHttpClient.get<Mfa>(API_ROUTES.GET_MFA),
  });

export const useSendOTPEmail = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { error, ...rest } = useMutation({
    mutationFn: (email: string) => dynamicClient.auth.email.sendOTP(email),
    onSuccess,
  });

  return {
    ...rest,
    error: ERROR_MESSAGE_MAPPING[error?.message || ''] || '',
  };
};

export const useVerifyOTPEmail = ({
  onSuccess,
}: {
  onSuccess?: () => void;
}) => {
  const { error, ...rest } = useMutation({
    mutationFn: (otp: string) => dynamicClient.auth.email.verifyOTP(otp),
    onSuccess,
  });

  return {
    ...rest,
    error: ERROR_MESSAGE_MAPPING[error?.message || ''] || '',
  };
};

export const useLoginWithSocial = (onSuccess?: () => void) => {
  const { error, ...rest } = useMutation({
    mutationFn: async (provider: SocialProvider) =>
      dynamicClient.auth.social.connect({ provider }),
    onSuccess,
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useResendOTPEmail = () =>
  useMutation({
    mutationFn: () => dynamicClient.auth.email.resendOTP(),
  });

export const useCreateDefiUser = () => {
  const [setDefiUser] = useUserStore(useShallow(state => [state.setDefiUser]));

  const { error, ...rest } = useMutation({
    mutationFn: async (): Promise<DefiUser> =>
      await httpClient.post(API_ROUTES.CREATE_USER, {}),
    onSuccess: data => {
      setDefiUser(data);
    },
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

// KEEP THIS FOR FUTURE USE IF NEEDED
// export const useCreateUserWithEmail = ({
//   onSuccess,
// }: {
//   onSuccess?: (data: CreateUserResponse) => void;
// }) => {
//   const { error, ...rest } = useMutation({
//     mutationFn: async (email: string): Promise<CreateUserResponse> =>
//       dynamicHttpClient.post(API_ROUTES.CREATE_USER_WITH_EMAIL, { email }),
//     onSuccess,
//   });

//   return {
//     ...rest,
//     error: error ? getErrorMessage(error) : undefined,
//   };
// };

// export const useVerifyOTPEmail = (onSuccess?: () => void) => {
//   const { setUser } = useUserStore();
//   const { setIsAuthenticated } = useAuthStore();
//   const { error, ...rest } = useMutation({
//     mutationFn: async ({
//       verificationToken,
//       verificationUUID,
//     }: VerifyWithEmailPayload): Promise<VerifyWithEmailResponse> =>
//       dynamicHttpClient.post(API_ROUTES.VERIFY_OTP_EMAIL, {
//         verificationToken,
//         verificationUUID,
//       }),

//     onSuccess: async data => {
//       await saveToken(data.minifiedJwt);
//       setIsAuthenticated(true);
//       setUser(data.user);
//       onSuccess?.();
//     },
//   });

//   return {
//     ...rest,
//     error: error ? getErrorMessage(error) : undefined,
//   };
// };

// export const useResendOTPEmail = () =>
//   useMutation({
//     mutationFn: async ({ email, verificationUUID }: ResendOTPEmailPayload) =>
//       await dynamicHttpClient.post(API_ROUTES.RESEND_OTP_EMAIL, {
//         email,
//         verificationUUID,
//       }),
//   });
