import { createClient } from '@dynamic-labs/client';
import { ReactNativeExtension } from '@dynamic-labs/react-native-extension';
import { useReactiveClient } from '@dynamic-labs/react-hooks';

// Constants
import { ENV } from '@/constants';

export const dynamicClient = createClient({
  environmentId: ENV.DYNAMIC_ENVIRONMENT_ID,
}).extend(ReactNativeExtension());

export const useDynamic = () => useReactiveClient(dynamicClient);
