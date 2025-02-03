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
export type KeysOfKind<T, TCondition> = {
  [K in keyof T]: T[K] extends TCondition ? K : never;
}[keyof T];

export function groupBy<T>(
  array: T[],
  iteratee: KeysOfKind<T, string | number> | ((item: T) => string),
) {
  const result: Record<string, T[]> = {};

  for (const item of array) {
    const key =
      typeof iteratee === 'function'
        ? iteratee(item)
        : (item[iteratee] as string);
    if (!result[key]) result[key] = [];
    result[key].push(item);
  }

  return result;
}

export function partition<T, V extends T>(
  arr: T[],
  predicate: (item: T) => item is V,
): [V[], Exclude<T, V>[]];
export function partition<T>(
  arr: T[],
  predicate: (item: T) => boolean,
): [T[], T[]];
export function partition<T>(
  arr: T[],
  predicate: (item: T) => boolean,
): [T[], T[]] {
  const truthy: T[] = [];
  const falsy: T[] = [];

  for (const item of arr) {
    if (predicate(item)) {
      truthy.push(item);
    } else {
      falsy.push(item);
    }
  }
  return [truthy, falsy];
}
