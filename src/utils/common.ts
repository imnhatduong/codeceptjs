export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number,
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

export function uniq<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

export function uniqBy<T, V>(arr: T[], fn: (item: T) => V): T[] {
  const seen = new Set<V>();
  return arr.filter(item => {
    const key = fn(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export function sumBy<T, V extends number | bigint = number>(
  items: T[],
  iteratee: (item: T) => V,
) {
  let total: V | undefined;
  for (const item of items) {
    const value = iteratee(item);
    if (total) {
      // @ts-expect-error Not fixing it right now
      total += iteratee(item);
    } else {
      total = value;
    }
  }
  return total || (0 as V);
}

export function maxBy<T, V extends number | string>(
  array: T[],
  iteratee: (item: T) => V,
) {
  if (array.length === 0) return;
  let maxItem = array[0];
  let maxValue = iteratee(maxItem);

  for (const item of array) {
    const value = iteratee(item);
    if (value > maxValue) {
      maxValue = value;
      maxItem = item;
    }
  }

  return maxItem;
}
