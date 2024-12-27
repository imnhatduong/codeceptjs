import { useMutation, useQuery } from '@tanstack/react-query';

// Constants
import { API_ROUTES, ERROR_MESSAGE_MAPPING, QUERY_KEY } from '@/constants';

// Services
import { dynamicHttpClient } from '@/services/http-client';
import { dynamicClient } from '@/services/dynamic/client';

export const useGetMFA = () => {
  // TODO: handle to resolve data, error, and loading
  return useQuery({
    queryKey: [QUERY_KEY.MFA],
    queryFn: async () => await dynamicHttpClient.get(API_ROUTES.GET_MFA),
  });
};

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

export const useResendOTPEmail = () =>
  useMutation({
    mutationFn: () => dynamicClient.auth.email.resendOTP(),
  });
