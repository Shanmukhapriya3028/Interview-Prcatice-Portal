
const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function api(path, { method="GET", body, headers } = {}){
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { "Content-Type":"application/json", ...(headers||{}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}
