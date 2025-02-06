import { truncateEmailMiddle } from '../email';

describe('truncateEmailMiddle', () => {
  it('should return the original email if local part is within max length', () => {
    const email = 'short@example.com';
    const result = truncateEmailMiddle(email, 10);
    expect(result).toBe(email);
  });

  it('should truncate the local part of the email if it exceeds max length', () => {
    const email = 'verylonglocalpart@example.com';
    const result = truncateEmailMiddle(email, 10);
    expect(result).toBe('ver...art@example.com');
  });

  it('should handle emails with no domain part', () => {
    const email = 'localpartonly';
    const result = truncateEmailMiddle(email, 10);
    expect(result).toBe(email);
  });

  it('should handle emails with exact max length local part', () => {
    const email = 'exactlength@example.com';
    const result = truncateEmailMiddle(email, 12);
    expect(result).toBe(email);
  });
});
