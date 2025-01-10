import { useMutation } from '@tanstack/react-query';
import { API_ROUTES } from '@/constants';
import { CreateSwapPayload, CreateSwapResponse } from '@/interfaces';
import { httpClient } from '@/services/http-client';
import { getErrorMessage } from '@/utils';

export const useCreateSwap = () => {
  const { error, ...rest } = useMutation({
    mutationFn: async (
      payload: CreateSwapPayload,
    ): Promise<CreateSwapResponse> =>
      await httpClient.post(API_ROUTES.SWAP, payload),
  });

  return {
    ...rest,
    error: error ? getErrorMessage(error) : undefined,
  };
};
