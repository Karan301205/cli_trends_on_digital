/**
 * Posts JSON to the Express API and normalises the response to
 * `{ ok, message, errors }` so forms can render it directly.
 */
export async function postJson(url, body) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    return {
      ok: res.ok && data.ok !== false,
      message: data.message || (res.ok ? 'Done.' : 'Something went wrong. Please try again.'),
      errors: data.errors || {},
    };
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.', errors: {} };
  }
}
