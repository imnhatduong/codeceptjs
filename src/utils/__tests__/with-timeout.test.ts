import { withTimeout } from '../with-timeout';
import { TIMING } from '@/constants';

describe('withTimeout', () => {
  jest.useFakeTimers();

  it('should resolve the promise before timeout', async () => {
    const promise = new Promise(resolve =>
      setTimeout(() => resolve('success'), 100),
    );
    const result = withTimeout(promise, 200);

    jest.advanceTimersByTime(100);
    await expect(result).resolves.toBe('success');
  });

  it('should reject the promise when it times out', async () => {
    const promise = new Promise(resolve =>
      setTimeout(() => resolve('success'), 200),
    );
    const result = withTimeout(promise, 100);

    jest.advanceTimersByTime(100);
    await expect(result).rejects.toThrow('Request timed out');
  });

  it('should use the default timeout if not provided', async () => {
    const promise = new Promise(resolve =>
      setTimeout(() => resolve('success'), TIMING.REQUEST_TIMEOUT + 100),
    );
    const result = withTimeout(promise);

    jest.advanceTimersByTime(TIMING.REQUEST_TIMEOUT);
    await expect(result).rejects.toThrow('Request timed out');
  });

  afterEach(() => {
    jest.clearAllTimers();
  });
});
