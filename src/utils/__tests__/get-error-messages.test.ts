import { getErrorMessage } from '../get-error-messages';

describe('getErrorMessage', () => {
  it('should return the message from an Error object', () => {
    const error = new Error('Test error message');
    const result = getErrorMessage(error);
    expect(result).toBe('Test error message');
  });

  it('should return the message from an object with a message property', () => {
    const error = { message: 'Test error message' };
    const result = getErrorMessage(error);
    expect(result).toBe('Test error message');
  });

  it('should return the error if it is a string', () => {
    const error = 'Test error message';
    const result = getErrorMessage(error);
    expect(result).toBe('Test error message');
  });

  it('should return a default message for unknown error types', () => {
    const error = 12345;
    const result = getErrorMessage(error);
    expect(result).toBe('Something went wrong. Please try again later.');
  });

  it('should return a default message for null error', () => {
    const error = null;
    const result = getErrorMessage(error);
    expect(result).toBe('Something went wrong. Please try again later.');
  });

  it('should return a default message for undefined error', () => {
    const error = undefined;
    const result = getErrorMessage(error);
    expect(result).toBe('Something went wrong. Please try again later.');
  });
});
