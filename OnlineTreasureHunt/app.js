const UNLOCKS = {
  // Change these codes to new random strings before printing QRs.
  // Each QR should point to: index.html?code=<one of these keys>
  "stone-9f3a2k": {
    id: "clue1",
    order: 1,
    title: "Clue 1 — The First Mark",
    url: "clue1.html",
    hint: "Find the carved stone and scan the code."
  },
  "clock-4m1q8b": {
    id: "clue2",
    order: 2,
    title: "Clue 2 — The Ticking Truth",
    url: "clue2.html",
    hint: "Look for the clockface and scan the code."
  },
  "river-x7p0zz": {
    id: "clue3",
    order: 3,
    title: "Clue 3 — The Quiet Current",
    url: "clue3.html",
    hint: "Near running water, scan the code."
  },
};

export const UNLOCK_STORAGE_KEY = "online_treasure_hunt_unlocked_v1";
const STORAGE_KEY = UNLOCK_STORAGE_KEY;

function safeJsonParse(value, fallback) {
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function getAllUnlockDefinitions() {
  return UNLOCKS;
}

export function getUnlockEntryById(id) {
  return Object.values(UNLOCKS).find((u) => u.id === id) ?? null;
}

export function getUnlockedMap() {
  return safeJsonParse(localStorage.getItem(STORAGE_KEY), {});
}

export function setUnlockedMap(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

export function redeemCode(code) {
  if (!code || typeof code !== "string") {
    return { ok: false, reason: "Missing code" };
  }

  const entry = UNLOCKS[code];
  if (!entry) return { ok: false, reason: "Unknown code" };

  const unlocked = getUnlockedMap();
  const already = Boolean(unlocked[entry.id]);

  unlocked[entry.id] = {
    at: Date.now(),
    code,
  };
  setUnlockedMap(unlocked);

  return { ok: true, entry, already };
}

export function hasUnlock(clueId) {
  const unlocked = getUnlockedMap();
  return Boolean(unlocked[clueId]);
}

/** Call from each clue HTML page so “Found clues” updates when the page is actually opened. */
export function recordCluePageView(clueId) {
  const unlocked = getUnlockedMap();
  if (unlocked[clueId]) return;
  unlocked[clueId] = { at: Date.now() };
  setUnlockedMap(unlocked);
}

export function formatWhen(ts) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleString();
  }
}

