// All persistence + NASA calls live here. Swap the bodies for real backend calls later.
const SAVE_KEY = 'solar_quest_save_v1';
const NASA_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';
const mediaCache = {};

export async function loadGame() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { return {}; }
}
export async function saveGame(state) { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
export async function resetGame() { localStorage.removeItem(SAVE_KEY); }

// NASA Image and Video Library: one picture + title per planet (cached).
export async function getPlanetMedia(name) {
  if (name in mediaCache) return mediaCache[name];
  try {
    const r = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(name + ' planet')}&media_type=image`);
    const j = await r.json();
    const it = j.collection.items.find((i) => i.links && i.links[0] && i.links[0].href);
    mediaCache[name] = it ? { img: it.links[0].href, title: it.data[0].title } : null;
  } catch { mediaCache[name] = null; }
  return mediaCache[name];
}

// NASA APOD (uses the API key).
export async function getApod() {
  try { return await (await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_KEY}`)).json(); }
  catch { return null; }
}
