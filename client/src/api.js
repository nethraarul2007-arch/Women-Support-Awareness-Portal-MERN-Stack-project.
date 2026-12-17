const API_URL = import.meta.env.VITE_API_URL;

export const CATEGORIES = ["Women's Rights", 'Government Schemes', 'Helplines', 'Support Organizations'];

// Small wrapper around fetch (async/await) that adds the admin token when present
export async function request(path, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}
