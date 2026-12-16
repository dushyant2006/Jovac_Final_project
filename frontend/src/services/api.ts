const BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:8000";

export function getToken() {
  return sessionStorage.getItem("lexgraph_token");
}

export function setToken(token: string) {
  sessionStorage.setItem("lexgraph_token", token);
}

export function clearToken() {
  sessionStorage.removeItem("lexgraph_token");
}

async function request(
  path: string,
  options: RequestInit = {}
) {
  const headers = new Headers(options.headers);
  const token = getToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (!(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      typeof data.detail === "string"
        ? data.detail
        : `Request failed (${response.status})`
    );
  }

  return data;
}

export const api = {
  register: (
    name: string,
    email: string,
    password: string
  ) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email: string, password: string) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  me: () => request("/auth/me"),

  cases: () => request("/cases"),

  createCase: (name: string) =>
    request("/cases", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),

  documents: (id: string) =>
    request(`/cases/${id}/documents`),

  upload: (id: string, file: File) => {
    const form = new FormData();
    form.append("file", file);

    return request(`/cases/${id}/documents`, {
      method: "POST",
      body: form,
    });
  },

  ask: (
    id: string,
    question: string,
    mode: string
  ) =>
    request(`/cases/${id}/ask`, {
      method: "POST",
      body: JSON.stringify({ question, mode }),
    }),

  graph: (id: string) =>
    request(`/cases/${id}/graph`),

  history: (id: string) =>
    request(`/cases/${id}/history`),
};