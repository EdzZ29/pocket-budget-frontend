import { Platform } from "react-native";

/**
 * Base URL of the Pocket Budget API.
 *
 * Override for physical devices by setting EXPO_PUBLIC_API_URL in .env to your
 * machine's LAN address, e.g. http://192.168.1.20:5000/api
 *
 * Defaults target a locally running backend:
 *  - Android emulator reaches the host machine via 10.0.2.2
 *  - iOS simulator / web can use localhost
 */
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  (Platform.OS === "android"
    ? "http://10.0.2.2:5000/api"
    : "http://localhost:5000/api");

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
};

export type AuthResponse = {
  user: AuthUser;
  accessToken: string;
};

/** Error carrying the HTTP status so screens can react to it if needed. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string;
};

/** Fail fast instead of hanging when the host is unreachable/misconfigured. */
const REQUEST_TIMEOUT_MS = 15000;

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, token } = opts;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch {
    // Network-level failure (server down, wrong host, no connectivity) or timeout.
    throw new ApiError(
      "Can't reach the server. Check your connection and the API URL.",
      0,
    );
  } finally {
    clearTimeout(timeout);
  }

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json() : null;

  if (!res.ok) {
    // Nest returns { message: string | string[] } on errors.
    const raw = (data as { message?: string | string[] })?.message;
    const message = Array.isArray(raw) ? raw[0] : (raw ?? "Something went wrong");
    throw new ApiError(message, res.status);
  }

  return data as T;
}

export const authApi = {
  register: (input: { name: string; email: string; password: string }) =>
    request<AuthResponse>("/auth/register", { method: "POST", body: input }),

  login: (input: { email: string; password: string }) =>
    request<AuthResponse>("/auth/login", { method: "POST", body: input }),

  me: (token: string) => request<AuthUser>("/auth/me", { token }),
};
