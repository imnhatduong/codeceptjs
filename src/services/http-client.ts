import { ENV, ERROR_MESSAGES } from '@/constants';
import { useAuthStore } from '@/stores';

enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
}

interface IApiClient<T> {
  endpoint: string;
  method: string;
  body?: T;
  token?: string;
  headers?: Record<string, string>;
}

class HttpService {
  private readonly apiUrl: string;

  constructor(apiUrl: string = `${ENV.API_ENDPOINT}/api` || '') {
    this.apiUrl = apiUrl;
  }

  private async createRequest<TResponse, TPayload = undefined>({
    endpoint,
    method,
    body,
    headers,
  }: IApiClient<TPayload>): Promise<TResponse> {
    const token = useAuthStore.getState().token;
    const options: RequestInit = {
      method,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(`${this.apiUrl}${endpoint}`, options);

      if (!response.ok) {
        const error = await response.json();

        throw new Error(
          error.error || `Error: ${response.status} - ${response.statusText}`,
        );
      }

      if (response.status === 204) {
        return {} as TResponse;
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }

      throw new Error(ERROR_MESSAGES.DEFAULT);
    }
  }

  // GET method
  async get<TResponse>(endpoint: string, token?: string): Promise<TResponse> {
    return this.createRequest<TResponse>({
      endpoint,
      method: HttpMethod.GET,
      token,
    });
  }

  // POST method
  async post<TResponse, TPayload>(
    endpoint: string,
    body: TPayload,
    token?: string,
  ): Promise<TResponse> {
    return this.createRequest<TResponse, TPayload>({
      endpoint,
      method: HttpMethod.POST,
      body,
      token,
    });
  }

  // PUT method
  async put<TResponse, TPayload>(
    endpoint: string,
    body: TPayload,
    token?: string,
  ): Promise<TResponse> {
    return this.createRequest<TResponse, TPayload>({
      endpoint,
      method: HttpMethod.PUT,
      body,
      token,
    });
  }

  // PATCH method
  async patch<TResponse, TPayload>(
    endpoint: string,
    body: TPayload,
    token?: string,
  ): Promise<TResponse> {
    return this.createRequest<TResponse, TPayload>({
      endpoint,
      method: HttpMethod.PATCH,
      body,
      token,
    });
  }

  // DELETE method
  async delete<TResponse, TPayload>(
    endpoint: string,
    body: TPayload,
    headers?: Record<string, string>,
    token?: string,
  ): Promise<TResponse> {
    return this.createRequest<TResponse, TPayload>({
      endpoint,
      body,
      method: HttpMethod.DELETE,
      token,
      headers,
    });
  }
}

export const httpClient = new HttpService();

export const dynamicHttpClient = new HttpService(ENV.DYNAMIC_API_ENDPOINT);
