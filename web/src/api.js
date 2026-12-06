const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const ATTEMPTS = 4;
const TIMEOUT_MS = 20000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class ApiError extends Error {}

// Wake the free server as soon as the page opens
export function warmUp() {
  fetch(`${API_URL}/health`).catch(() => {});
}

export async function getRecommendations(body, { onRetry } = {}) {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(`${API_URL}/api/v1/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return data;
      if (res.status < 500) {
        throw new ApiError(data.errors ? data.errors.join(', ') : data.error || 'Request failed');
      }
      // 5xx: the server may still be waking up, so retry
    } catch (err) {
      if (err instanceof ApiError) throw err;
    } finally {
      clearTimeout(timer);
    }
    if (attempt < ATTEMPTS) {
      onRetry?.(attempt);
      await sleep(3000);
    }
  }
  throw new Error('Could not reach the server. Please try again in a moment.');
}