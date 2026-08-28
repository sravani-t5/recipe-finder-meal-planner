import { browser } from '$app/environment';

export function loadJSON(key, fallback) {
  if (!browser) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  if (!browser) return;
  localStorage.setItem(key, JSON.stringify(value));
}
