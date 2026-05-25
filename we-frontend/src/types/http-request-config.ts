export interface HttpRequestConfig {
    params?: Record<string, string | number | boolean>
    headers?: HeadersInit
}