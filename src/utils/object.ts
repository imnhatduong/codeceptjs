// Utility type to extract keys of a type T whose values match a condition TCondition
export type KeysOfKind<T, TCondition> = {
  [K in keyof T]: T[K] extends TCondition ? K : never;
}[keyof T];

// Function to create an object with keys generated from an array of objects
// array: The array of objects to be transformed
// iteratee: A function or key to generate the keys for the resulting object
export function keyBy<T>(
  array: T[],
  iteratee: KeysOfKind<T, string | number> | ((item: T) => string | number),
): Record<string, T> {
  return array.reduce(
    (result, item) => {
      const key =
        typeof iteratee === 'function'
          ? iteratee(item)
          : (item[iteratee] as string);
      result[key] = item;

      return result;
    },
    {} as Record<string, T>,
  );
}

export const isEmptyObject = (obj: object): boolean => {
  return Object.keys(obj).length === 0;
};
