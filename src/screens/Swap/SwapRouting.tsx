import { useEffect, useState } from 'react';

// Logic
import { useCountdown } from '@/hooks';

// Constants
import { MAX_COUNTDOWN_TIME } from '@/constants';

// Components
import { YStack } from 'tamagui';
import { RouteButton, SwapProgress } from '@/components';
import { ExtendedCompletedRoute, ApiQuote } from '@defi-app/sdk/';

type Props = {
  routeStatuses: ExtendedCompletedRoute[];
  swapDetail: ApiQuote;
};

export const SwapRouting = ({ routeStatuses, swapDetail }: Props) => {
  const [showRouting, setShowRouting] = useState(false);
  const { countdown, startCountdown } = useCountdown(MAX_COUNTDOWN_TIME);

  useEffect(() => {
    startCountdown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleShowRouting = () => {
    setShowRouting(true);
  };

  return (
    <YStack justifyContent="center">
      <RouteButton
        timeLeft={countdown}
        swapDetail={swapDetail}
        onPress={handleShowRouting}
      />
      <SwapProgress
        isOpen={showRouting}
        swapDetail={swapDetail}
        routeStatuses={routeStatuses}
        onOpenChange={setShowRouting}
      />
    </YStack>
  );
};
