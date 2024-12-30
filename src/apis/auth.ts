import { useMutation, useQuery } from '@tanstack/react-query';

// Constants
import { API_ROUTES, QUERY_KEY } from '@/constants';

// Services
import { dynamicHttpClient } from '@/services/http-client';
import { getErrorMessage } from '@/utils/get-error-messages';
import {
  CreateUserResponse,
  Mfa,
  ResendOTPEmailPayload,
  VerifyMFAPayload,
  VerifyWithEmailPayload,
  VerifyWithEmailResponse,
} from '@/interfaces';

// Stores
import { useUserStore, saveToken } from '@/stores';

export const useCreateUserWithEmail = ({
  onSuccess,
}: {
  onSuccess?: (data: CreateUserResponse) => void;
}) => {
  const { error, ...rest } = useMutation({
    mutationFn: async (email: string): Promise<CreateUserResponse> =>
      dynamicHttpClient.post(API_ROUTES.CREATE_USER_WITH_EMAIL, { email }),
    onSuccess,
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useVerifyOTPEmail = (onSuccess?: () => void) => {
  const { setUser } = useUserStore();
  const { error, ...rest } = useMutation({
    mutationFn: async ({
      verificationToken,
      verificationUUID,
    }: VerifyWithEmailPayload): Promise<VerifyWithEmailResponse> =>
      dynamicHttpClient.post(API_ROUTES.VERIFY_OTP_EMAIL, {
        verificationToken,
        verificationUUID,
      }),

    onSuccess: async data => {
      await saveToken(data.minifiedJwt);
      setUser(data.user);
      onSuccess?.();
    },
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};

export const useResendOTPEmail = () =>
  useMutation({
    mutationFn: async ({ email, verificationUUID }: ResendOTPEmailPayload) =>
      await dynamicHttpClient.post(API_ROUTES.RESEND_OTP_EMAIL, {
        email,
        verificationUUID,
      }),
  });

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
