import { useEffect, useState } from 'react';

// Logic
import { useCountdown } from '@/hooks';

// Constants
import { MAX_COUNTDOWN_TIME } from '@/constants';

// Components
import { YStack } from 'tamagui';
import { RouteButton, SwapProgress } from '@/components';
import { ExtendedCompletedRoute, Quote } from '@defi-app/sdk/';

type Props = {
  routePreview: ExtendedCompletedRoute[];
  quote: Quote;
};

export const SwapRouting = ({ quote, routePreview }: Props) => {
  const [showRouting, setShowRouting] = useState(false);
  const { countdown, startCountdown } = useCountdown(MAX_COUNTDOWN_TIME);

  useEffect(() => {
    startCountdown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quote]);

  const handleShowRouting = () => {
    setShowRouting(true);
  };

  const routeStatus = routePreview.filter(
    route => route.routeType !== 'FEE',
  )[0];

  return (
    <YStack justifyContent="center">
      <RouteButton
        timeLeft={countdown}
        quote={quote}
        onPress={handleShowRouting}
      />
      {routeStatus && (
        <SwapProgress
          isOpen={showRouting}
          quote={quote}
          routeStatus={routeStatus}
          onOpenChange={setShowRouting}
        />
      )}
    </YStack>
  );
};
