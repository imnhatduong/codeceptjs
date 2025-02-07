import { renderHook, act } from 'test-utils';
import { useCountdown } from '../useCountdown';

jest.useFakeTimers();

describe('useCountdown', () => {
  it('should stop at zero', () => {
    const { result } = renderHook(() => useCountdown(2));

    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(result.current.countdown).toBe(0);

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(result.current.countdown).toBe(0);
  });
});
