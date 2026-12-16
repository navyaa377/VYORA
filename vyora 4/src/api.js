// Thin API client for the frontend. Set VITE_API_URL in the client's .env (default below).
const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const api = async (path, { method = "GET", body } = {}) => {
  const token = sessionStorage.getItem("vyora_token");
  const res = await fetch(BASE + path, { method, headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) }, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
};
export const setToken = (t) => (t ? sessionStorage.setItem("vyora_token", t) : sessionStorage.removeItem("vyora_token"));
