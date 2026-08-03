const baseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";
const key = "wastexchange_access_token";
type User = { id: string; companyName: string; email: string; role: "Buyer" | "Seller" };
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, { ...options, headers: { "Content-Type": "application/json", ...options.headers } });
  const payload = (await response.json().catch(() => ({}))) as T & { detail?: string };
  if (!response.ok) throw new Error(payload.detail ?? `Request failed (${response.status})`);
  return payload;
}
export async function login(email: string, password: string): Promise<User> {
  const session = await request<{ access_token: string }>("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  sessionStorage.setItem(key, session.access_token);
  return profile();
}
export async function register(input: { companyName: string; gstNumber: string; email: string; password: string; role: "Buyer" | "Seller" }): Promise<User> {
  await request("/api/auth/register", { method: "POST", body: JSON.stringify({ ...input, location: { type: "Point", coordinates: [72.8777, 19.076] } }) });
  return login(input.email, input.password);
}
export function profile(): Promise<User> { const token = sessionStorage.getItem(key); if (!token) return Promise.reject(new Error("Please sign in")); return request<User>("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } }); }
