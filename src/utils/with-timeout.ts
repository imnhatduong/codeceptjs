import { TIMING } from '@/constants';

export const withTimeout = async <T>(
  promise: Promise<T>,
  timeout: number = TIMING.REQUEST_TIMEOUT,
): Promise<T> => {
  let timeoutId: NodeJS.Timeout;

  const timeoutPromise = new Promise<never>(
    (_, reject) =>
      (timeoutId = setTimeout(() => {
        return reject(new Error('Request timed out'));
      }, timeout)),
  );

  return Promise.race([promise, timeoutPromise]).finally(() => {
    clearTimeout(timeoutId);
  });
};
