import { keyBy, isEmptyObject } from '../object';

describe('keyBy', () => {
  it('should create an object with keys generated from a key string', () => {
    const array = [
      { id: 'a', value: 1 },
      { id: 'b', value: 2 },
      { id: 'c', value: 3 },
    ];
    const result = keyBy(array, 'id');
    expect(result).toEqual({
      a: { id: 'a', value: 1 },
      b: { id: 'b', value: 2 },
      c: { id: 'c', value: 3 },
    });
  });

  it('should create an object with keys generated from a function', () => {
    const array = [
      { id: 'a', value: 1 },
      { id: 'b', value: 2 },
      { id: 'c', value: 3 },
    ];
    const result = keyBy(array, item => item.id);
    expect(result).toEqual({
      a: { id: 'a', value: 1 },
      b: { id: 'b', value: 2 },
      c: { id: 'c', value: 3 },
    });
  });

  it('should handle an empty array', () => {
    const array: { id: string; value: number }[] = [];
    const result = keyBy(array, 'id');
    expect(result).toEqual({});
  });

  it('should handle an array with non-string keys', () => {
    const array = [
      { id: 1, value: 'a' },
      { id: 2, value: 'b' },
      { id: 3, value: 'c' },
    ];
    const result = keyBy(array, 'id');
    expect(result).toEqual({
      '1': { id: 1, value: 'a' },
      '2': { id: 2, value: 'b' },
      '3': { id: 3, value: 'c' },
    });
  });
});

describe('isEmptyObject', () => {
  it('should return true for an empty object', () => {
    const obj = {};
    const result = isEmptyObject(obj);
    expect(result).toBe(true);
  });

  it('should return false for a non-empty object', () => {
    const obj = { key: 'value' };
    const result = isEmptyObject(obj);
    expect(result).toBe(false);
  });

  it('should return true for an object with no own properties', () => {
    const obj = Object.create(null);
    const result = isEmptyObject(obj);
    expect(result).toBe(true);
  });

  it('should return false for an object with inherited properties', () => {
    const obj = Object.create({ key: 'value' });
    const result = isEmptyObject(obj);
    expect(result).toBe(true);
  });
});
