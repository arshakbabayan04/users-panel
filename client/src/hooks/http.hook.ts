import { useCallback, useState } from "react";

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const useHttp = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(async <T = unknown>(
    url: string, 
    method = 'GET', 
    body: unknown = undefined, 
    headers: Record<string, string> = {'Content-Type': 'application/json'}
    ): Promise<T> => {
    
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const requestHeaders = {...headers, ...(token && { Authorization: `Bearer ${token}` })}
      const response = await fetch(url, { method, body: body === undefined ? undefined : JSON.stringify(body), headers: requestHeaders });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);

        if (response.status === 401 && url !== "/api/auth/login") {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
        throw new HttpError(response.status, payload?.message ?? "Request failed");
      }

      if (response.status === 204) return undefined as T;

      return (await response.json()) as T;
    } catch (e) {
      setError(e instanceof HttpError ? e.message : "Server is unavailable");
      throw e;
    }
    finally {
      setLoading(false);
    }
    
  }, [])

  const clearError = useCallback(() => setError(null), []);

  return { loading, error, request, clearError };
}