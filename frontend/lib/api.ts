const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8089/api/v1";

// Sends JSON to the backend and throws its error message if the request fails.
export async function postJson(path: string, body: object) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => {
    throw new Error("Can't reach the server. Check that the backend is running.");
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = Array.isArray(data.message) ? data.message.join(". ") : data.message;
    throw new Error(message ?? "Something went wrong. Try again.");
  }
  return data;
}
