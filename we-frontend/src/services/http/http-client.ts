import type { HttpRequestConfig } from "@/types/http-request-config"

export class HttpError extends Error {
  constructor(
    public readonly status: number,

    message: string,
  ) {
    super(message)
  }
}

export class HttpClient {
  private readonly baseUrl = import.meta.env.VITE_API_BASE_URL

  async get<T>(
    url: string,
    params?: Record<
      string,
      string | number
    >): Promise<T> {
    const requestUrl = new URL(
      `${this.baseUrl}${url}`,
    )

    if (params) {
      Object.entries(params).forEach(
        ([key, value]) => {
          requestUrl.searchParams.set(
            key,

            String(value),
          )
        },
      )
    }

    const response = await fetch(
      requestUrl.toString(),
    )

    const data =
      await response.json()

    if (!response.ok) {
      throw new HttpError(
        response.status,

        data.message ??
        'Unexpected error occurred',
      )
    }

    return data
  }

  async delete<T>(url: string): Promise<T> {
    const response = await fetch(
      `${this.baseUrl}${url}`,

      {
        method: 'DELETE',
      },
    )

    const data = await response.json()

    if (!response.ok) {
      throw new HttpError(
        response.status,

        data.message ?? 'Unexpected error occurred',
      )
    }

    return data
  }

  async post<T>(url: string, body?: BodyInit, headers?: HeadersInit): Promise<T> {
    const response = await fetch(
      `${this.baseUrl}${url}`,

      {
        method: 'POST',
        body,
        headers,
      },
    )

    const data = await response.json()

    if (!response.ok) {
      throw new HttpError(
        response.status,

        data.message ?? 'Unexpected error occurred',
      )
    }

    return data
  }
}

export const httpClient = new HttpClient()
