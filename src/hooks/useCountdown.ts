import { useState, useEffect, useCallback } from 'react';

export const useCountdown = (initialTime: number = 30) => {
  const [countdown, setCountdown] = useState<number>(0);
  const [isCounting, setIsCounting] = useState<boolean>(false);

  const startCountdown = useCallback(() => {
    if (!isCounting) {
      setCountdown(initialTime);
      setIsCounting(true);
    }
  }, [isCounting, initialTime]);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isCounting && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsCounting(false);
    }

    return () => clearInterval(timer);
  }, [isCounting, countdown]);

  return { countdown, isCounting, startCountdown };
};
