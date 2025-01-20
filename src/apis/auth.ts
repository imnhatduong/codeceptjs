import { useMutation, useQuery } from '@tanstack/react-query';
import { SocialProvider } from '@dynamic-labs/client';
import { useShallow } from 'zustand/react/shallow';
import { useEffect } from 'react';

// Constants
import { API_ROUTES, ERROR_MESSAGE_MAPPING, QUERY_KEY } from '@/constants';

// Interfaces
import {
  DefiUser,
  CreateMfaResponse,
  Mfa,
  VerifyMFAPayload,
  VerifyMfaResponse,
} from '@/interfaces';

// Logic
import { dynamicHttpClient, httpClient, dynamicClient } from '@/services';
import { getErrorMessage } from '@/utils/get-error-messages';
import { queryClient } from '@/configs';
import { withTimeout } from '@/utils';

// Stores
import { useAuthStore, useUserStore } from '@/stores';

export const useVerifyMFA = (onSuccess?: () => void) => {
  const { setMfaToken } = useAuthStore();
  const { error, ...rest } = useMutation({
    mutationFn: async (payload: VerifyMFAPayload): Promise<VerifyMfaResponse> =>
      dynamicHttpClient.post(API_ROUTES.VERIFY_MFA, {
        ...payload,
        createMfaToken: {
          singleUse: true,
        },
      }),
    onSuccess: async data => {
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.MFA_LIST] });
      setMfaToken(data.mfaToken);
      onSuccess?.();
    },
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
      await dynamicHttpClient.get<CreateMfaResponse>(API_ROUTES.REGISTER_MFA),
  });

export const useGetMFA = () => {
  const [setMfa] = useAuthStore(state => [state.setMfa]);

  const { data, error, ...rest } = useQuery({
    queryKey: [QUERY_KEY.MFA_LIST],
    queryFn: async () => await dynamicHttpClient.get<Mfa>(API_ROUTES.GET_MFA),
  });

  useEffect(() => {
    if (data) {
      setMfa(data);
    }
  }, [data, setMfa]);

  return {
    ...rest,
    data,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useDeleteMFA = (onSuccess?: () => void) => {
  const { mfaToken } = useAuthStore();
  const { data, error, ...rest } = useMutation({
    mutationFn: async (id: string) => {
      await dynamicHttpClient.delete(
        API_ROUTES.DELETE_MFA(id),
        {},
        {
          'x-mfa-auth-token': mfaToken!,
        },
      );
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.MFA_LIST] });
      onSuccess?.();
    },
  });

  return {
    ...rest,
    data,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useSendOTPEmail = ({
  onSuccess,
}: {
  onSuccess?: (email: string) => void;
}) => {
  const { error, ...rest } = useMutation({
    mutationFn: (email: string) =>
      withTimeout(dynamicClient.auth.email.sendOTP(email)),
    onSuccess: (_, email) => onSuccess?.(email),
  });

  return {
    ...rest,
    error: ERROR_MESSAGE_MAPPING[error?.message || ''] || '',
  };
};

export const useVerifyOTPEmail = () => {
  const { error, ...rest } = useMutation({
    mutationFn: (otp: string) =>
      withTimeout(dynamicClient.auth.email.verifyOTP(otp)),
  });

  return {
    ...rest,
    error: ERROR_MESSAGE_MAPPING[error?.message || ''] || '',
  };
};

export const useLoginWithSocial = (onSuccess?: () => void) => {
  const { error, ...rest } = useMutation({
    mutationFn: async (provider: SocialProvider) =>
      withTimeout(dynamicClient.auth.social.connect({ provider })),
    onSuccess,
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useResendOTPEmail = () =>
  useMutation({
    mutationFn: () => withTimeout(dynamicClient.auth.email.resendOTP()),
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
