// http-client.test.ts
import { httpClient } from '../http-client';
import { useAuthStore } from '@/stores';
import { ENV, ERROR_MESSAGES } from '@/constants';

jest.mock('@/stores', () => ({
  useAuthStore: {
    getState: jest.fn(),
  },
}));

global.fetch = jest.fn();

describe('HttpService', () => {
  const mockToken = 'mock-token';
  const mockResponse = { data: 'mock-data' };

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthStore.getState as jest.Mock).mockReturnValue({ token: mockToken });
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue(mockResponse),
    });
  });

  it('should make a GET request', async () => {
    const response = await httpClient.get('/test-endpoint');
    expect(fetch).toHaveBeenCalledWith(
      `${ENV.API_ENDPOINT}/api/test-endpoint`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${mockToken}`,
          'Content-Type': 'application/json',
        },
      },
    );
    expect(response).toEqual(mockResponse);
  });

  it('should make a POST request', async () => {
    const payload = { key: 'value' };
    const response = await httpClient.post('/test-endpoint', payload);
    expect(fetch).toHaveBeenCalledWith(
      `${ENV.API_ENDPOINT}/api/test-endpoint`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${mockToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
    );
    expect(response).toEqual(mockResponse);
  });

  it('should handle errors correctly', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 400,
      statusText: 'Bad Request',
      json: jest.fn().mockResolvedValue({ error: 'Bad Request' }),
    });

    await expect(httpClient.get('/test-endpoint')).rejects.toThrow(
      'Bad Request',
    );
  });

  // Add more tests for PUT, PATCH, DELETE methods similarly
});
