import { createClient } from '@dynamic-labs/client';
import { ReactNativeExtension } from '@dynamic-labs/react-native-extension';
import { useReactiveClient } from '@dynamic-labs/react-hooks';
import { ViemExtension } from '@dynamic-labs/viem-extension';
import { SolanaExtension } from '@dynamic-labs/solana-extension';

// Constants
import { ENV } from '@/constants';

export const dynamicClient = createClient({
  environmentId: ENV.DYNAMIC_ENVIRONMENT_ID,
})
  .extend(ReactNativeExtension())
  .extend(ViemExtension())
  .extend(SolanaExtension());

export const useDynamic = () => useReactiveClient(dynamicClient);
