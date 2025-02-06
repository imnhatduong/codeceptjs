import {
  debounce,
  groupBy,
  maxBy,
  partition,
  sumBy,
  uniq,
  uniqBy,
} from '../common';

jest.useFakeTimers();

describe('debounce', () => {
  it('should call the function after the specified delay', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc();
    expect(func).not.toBeCalled();

    jest.advanceTimersByTime(1000);
    expect(func).toBeCalled();
  });

  it('should not call the function immediately', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc();
    expect(func).not.toBeCalled();

    jest.advanceTimersByTime(500);
    expect(func).not.toBeCalled();
  });

  it('should call the function only once if invoked multiple times within the delay', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc();
    debouncedFunc();
    debouncedFunc();

    jest.advanceTimersByTime(1000);
    expect(func).toBeCalledTimes(1);
  });

  it('should call the function with the correct arguments', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc('arg1', 'arg2');
    jest.advanceTimersByTime(1000);
    expect(func).toBeCalledWith('arg1', 'arg2');
  });
});

describe('uniq', () => {
  it('should return an array with unique elements', () => {
    const input = [1, 2, 2, 3, 4, 4, 5];
    const output = uniq(input);
    expect(output).toEqual([1, 2, 3, 4, 5]);
  });

  it('should return an empty array when given an empty array', () => {
    const input: number[] = [];
    const output = uniq(input);
    expect(output).toEqual([]);
  });

  it('should return the same array when given an array with all unique elements', () => {
    const input = [1, 2, 3, 4, 5];
    const output = uniq(input);
    expect(output).toEqual([1, 2, 3, 4, 5]);
  });

  it('should work with different types of elements', () => {
    const input = ['a', 'b', 'b', 'c', 'a'];
    const output = uniq(input);
    expect(output).toEqual(['a', 'b', 'c']);
  });

  it('should work with mixed types of elements', () => {
    const input = [1, '1', 2, '2', 1, '1'];
    const output = uniq(input);
    expect(output).toEqual([1, '1', 2, '2']);
  });
});

describe('uniqBy', () => {
  it('should return an array with unique elements based on the provided function', () => {
    const input = [
      { id: 1, value: 'a' },
      { id: 2, value: 'b' },
      { id: 1, value: 'c' },
      { id: 3, value: 'd' },
    ];
    const output = uniqBy(input, item => item.id);
    expect(output).toEqual([
      { id: 1, value: 'a' },
      { id: 2, value: 'b' },
      { id: 3, value: 'd' },
    ]);
  });

  it('should return an empty array when given an empty array', () => {
    const input: { id: number; value: string }[] = [];
    const output = uniqBy(input, item => item.id);
    expect(output).toEqual([]);
  });

  it('should return the same array when given an array with all unique elements based on the provided function', () => {
    const input = [
      { id: 1, value: 'a' },
      { id: 2, value: 'b' },
      { id: 3, value: 'c' },
    ];
    const output = uniqBy(input, item => item.id);
    expect(output).toEqual(input);
  });

  it('should work with different types of elements and properties', () => {
    const input = [
      { id: '1', value: 'a' },
      { id: '2', value: 'b' },
      { id: '1', value: 'c' },
      { id: '3', value: 'd' },
    ];
    const output = uniqBy(input, item => item.id);
    expect(output).toEqual([
      { id: '1', value: 'a' },
      { id: '2', value: 'b' },
      { id: '3', value: 'd' },
    ]);
  });

  it('should work with mixed types of elements and properties', () => {
    const input = [
      { id: 1, value: 'a' },
      { id: '1', value: 'b' },
      { id: 2, value: 'c' },
      { id: '2', value: 'd' },
    ];
    const output = uniqBy(input, item => item.id);
    expect(output).toEqual([
      { id: 1, value: 'a' },
      { id: '1', value: 'b' },
      { id: 2, value: 'c' },
      { id: '2', value: 'd' },
    ]);
  });
});

describe('sumBy', () => {
  it('should correctly sum up the values based on the provided iteratee', () => {
    const items = [{ value: 1 }, { value: 2 }, { value: 3 }];
    const result = sumBy(items, item => item.value);
    expect(result).toBe(6);
  });

  it('should return 0 when given an empty array', () => {
    const items: { value: number }[] = [];
    const result = sumBy(items, item => item.value);
    expect(result).toBe(0);
  });

  it('should correctly sum up bigint values based on the provided iteratee', () => {
    const items = [
      { value: BigInt(1) },
      { value: BigInt(2) },
      { value: BigInt(3) },
    ];
    const result = sumBy(items, item => item.value);
    expect(result).toBe(BigInt(6));
  });

  it('should handle negative numbers correctly', () => {
    const items = [{ value: -1 }, { value: -2 }, { value: 3 }];
    const result = sumBy(items, item => item.value);
    expect(result).toBe(0);
  });

  it('should handle mixed positive and negative numbers correctly', () => {
    const items = [{ value: 10 }, { value: -5 }, { value: 3 }];
    const result = sumBy(items, item => item.value);
    expect(result).toBe(8);
  });
});

describe('maxBy', () => {
  it('should return the item with the maximum value based on the provided iteratee (numeric)', () => {
    const items = [{ value: 1 }, { value: 3 }, { value: 2 }];
    const result = maxBy(items, item => item.value);
    expect(result).toEqual({ value: 3 });
  });

  it('should return the item with the maximum value based on the provided iteratee (string)', () => {
    const items = [{ value: 'a' }, { value: 'c' }, { value: 'b' }];
    const result = maxBy(items, item => item.value);
    expect(result).toEqual({ value: 'c' });
  });

  it('should return undefined when given an empty array', () => {
    const items: { value: number }[] = [];
    const result = maxBy(items, item => item.value);
    expect(result).toBeUndefined();
  });

  it('should handle negative numbers correctly', () => {
    const items = [{ value: -1 }, { value: -3 }, { value: -2 }];
    const result = maxBy(items, item => item.value);
    expect(result).toEqual({ value: -1 });
  });

  it('should handle mixed positive and negative numbers correctly', () => {
    const items = [{ value: 10 }, { value: -5 }, { value: 3 }];
    const result = maxBy(items, item => item.value);
    expect(result).toEqual({ value: 10 });
  });
});

describe('groupBy', () => {
  it('should group items by a string property name', () => {
    const items = [
      { category: 'fruit', name: 'apple' },
      { category: 'fruit', name: 'banana' },
      { category: 'vegetable', name: 'carrot' },
    ];
    const result = groupBy(items, 'category');
    expect(result).toEqual({
      fruit: [
        { category: 'fruit', name: 'apple' },
        { category: 'fruit', name: 'banana' },
      ],
      vegetable: [{ category: 'vegetable', name: 'carrot' }],
    });
  });

  it('should group items by a number property name', () => {
    const items = [
      { id: 1, name: 'apple' },
      { id: 2, name: 'banana' },
      { id: 1, name: 'carrot' },
    ];
    const result = groupBy(items, 'id');
    expect(result).toEqual({
      '1': [
        { id: 1, name: 'apple' },
        { id: 1, name: 'carrot' },
      ],
      '2': [{ id: 2, name: 'banana' }],
    });
  });

  it('should group items by a function', () => {
    const items = [
      { category: 'fruit', name: 'apple' },
      { category: 'fruit', name: 'banana' },
      { category: 'vegetable', name: 'carrot' },
    ];
    const result = groupBy(items, item => item.category);
    expect(result).toEqual({
      fruit: [
        { category: 'fruit', name: 'apple' },
        { category: 'fruit', name: 'banana' },
      ],
      vegetable: [{ category: 'vegetable', name: 'carrot' }],
    });
  });

  it('should return an empty object when given an empty array', () => {
    const items: { category: string; name: string }[] = [];
    const result = groupBy(items, 'category');
    expect(result).toEqual({});
  });
});

describe('partition', () => {
  it('should correctly partition an array based on a boolean predicate', () => {
    const items = [1, 2, 3, 4, 5];
    const predicate = (item: number) => item % 2 === 0;
    const [truthy, falsy] = partition(items, predicate);
    expect(truthy).toEqual([2, 4]);
    expect(falsy).toEqual([1, 3, 5]);
  });

  it('should correctly partition an array based on a type predicate', () => {
    const items = [1, 'two', 3, 'four', 5];
    const predicate = (item: unknown): item is string =>
      typeof item === 'string';
    const [truthy, falsy] = partition(items, predicate);
    expect(truthy).toEqual(['two', 'four']);
    expect(falsy).toEqual([1, 3, 5]);
  });

  it('should return two empty arrays when given an empty array', () => {
    const items: number[] = [];
    const predicate = (item: number) => item % 2 === 0;
    const [truthy, falsy] = partition(items, predicate);
    expect(truthy).toEqual([]);
    expect(falsy).toEqual([]);
  });

  it('should handle an array with all elements matching the predicate', () => {
    const items = [2, 4, 6];
    const predicate = (item: number) => item % 2 === 0;
    const [truthy, falsy] = partition(items, predicate);
    expect(truthy).toEqual([2, 4, 6]);
    expect(falsy).toEqual([]);
  });

  it('should handle an array with no elements matching the predicate', () => {
    const items = [1, 3, 5];
    const predicate = (item: number) => item % 2 === 0;
    const [truthy, falsy] = partition(items, predicate);
    expect(truthy).toEqual([]);
    expect(falsy).toEqual([1, 3, 5]);
  });
});
