export const DENSITY_STORAGE_KEY = "portfolio-density";
export const DEFAULT_DENSITY = "comfortable";
export const COMPACT_DENSITY = "compact";

export function normalizeDensity(value) {
  return value === COMPACT_DENSITY ? COMPACT_DENSITY : DEFAULT_DENSITY;
}

export function readDensity(storage = typeof localStorage !== "undefined" ? localStorage : null) {
  try {
    return normalizeDensity(storage?.getItem(DENSITY_STORAGE_KEY));
  } catch {
    return DEFAULT_DENSITY;
  }
}

export function writeDensity(
  value,
  storage = typeof localStorage !== "undefined" ? localStorage : null
) {
  const density = normalizeDensity(value);
  try {
    storage?.setItem(DENSITY_STORAGE_KEY, density);
  } catch {
    // Storage can be unavailable in private mode; still apply for this session.
  }
  return density;
}

export function applyDensity(
  value,
  root = typeof document !== "undefined" ? document.documentElement : null
) {
  const density = normalizeDensity(value);
  if (root) {
    root.setAttribute("data-density", density);
  }
  return density;
}
