import type { WordTiming } from "../schema";

function normalizeToken(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Finds the start frame of a spoken keyword or multi-word phrase inside `wordTimings`.
 * Uses case-insensitive punctuation-stripped matching (exact, partial substring, and
 * multi-word sliding windows) and falls back cleanly to `fallbackFrame` if unavailable.
 */
export function findWordStartFrame(
  wordTimings: WordTiming[] | undefined,
  keyword: string,
  fps: number,
  fallbackFrame: number
): number {
  if (!wordTimings || wordTimings.length === 0) {
    return fallbackFrame;
  }

  const trimmed = keyword.trim();
  if (!trimmed) {
    return fallbackFrame;
  }

  const tokens = trimmed
    .split(/\s+/)
    .map(normalizeToken)
    .filter(Boolean);

  if (tokens.length === 0) {
    return fallbackFrame;
  }

  const cleanedWords = wordTimings.map((w) => normalizeToken(w.text));

  if (tokens.length === 1) {
    const target = tokens[0];
    // 1. Exact cleaned word match
    const exactIdx = cleanedWords.findIndex((w) => w === target);
    if (exactIdx !== -1) {
      return Math.max(0, Math.floor(wordTimings[exactIdx].startSec * fps));
    }
    // 2. Partial substring match on a word
    const partialIdx = cleanedWords.findIndex((w) => w.length > 0 && w.includes(target));
    if (partialIdx !== -1) {
      return Math.max(0, Math.floor(wordTimings[partialIdx].startSec * fps));
    }
    return fallbackFrame;
  }

  // Multi-word phrase: sliding window where each token matches the corresponding word
  const windowLen = tokens.length;
  for (let i = 0; i <= cleanedWords.length - windowLen; i++) {
    let allMatch = true;
    for (let j = 0; j < windowLen; j++) {
      const word = cleanedWords[i + j];
      const tok = tokens[j];
      if (!word || (word !== tok && !word.includes(tok))) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) {
      return Math.max(0, Math.floor(wordTimings[i].startSec * fps));
    }
  }

  // Fallback for multi-word / formatted tokens split differently by STT (e.g. "50,270" or "take-home")
  const joinedTarget = tokens.join("");
  for (let i = 0; i < cleanedWords.length; i++) {
    let joined = "";
    const maxSpan = Math.min(cleanedWords.length, i + windowLen + 2);
    for (let j = i; j < maxSpan; j++) {
      joined += cleanedWords[j];
      if (joined.length >= joinedTarget.length) {
        if (joined.includes(joinedTarget)) {
          return Math.max(0, Math.floor(wordTimings[i].startSec * fps));
        }
        break;
      }
    }
  }

  return fallbackFrame;
}

/**
 * Spreads `count` visual beats evenly across `[leadInFrames, durationFrames * (1 - tailHoldFraction)]`
 * so data-viz elements arrive continuously throughout narration instead of dumping in the first second.
 */
export function getPacedStartFrame(
  index: number,
  count: number,
  durationFrames: number,
  leadInFrames = 12,
  tailHoldFraction = 0.22
): number {
  const safeDuration = Math.max(1, durationFrames);
  const safeTail = Math.max(0, Math.min(0.85, tailHoldFraction));
  const safeLead = Math.max(0, Math.min(leadInFrames, Math.floor(safeDuration * 0.4)));
  const activeEnd = Math.max(safeLead, safeDuration * (1 - safeTail));

  if (count <= 1) {
    return Math.round(safeLead);
  }

  const clampedIndex = Math.max(0, Math.min(count - 1, index));
  const fraction = clampedIndex / (count - 1);
  return Math.round(safeLead + fraction * (activeEnd - safeLead));
}

/**
 * Returns the index of the currently active/highlighted beat for the given `frame`,
 * or `-1` if `frame` is before every beat start.
 */
export function getActiveStepIndex(frame: number, stepStarts: number[]): number {
  if (stepStarts.length === 0) {
    return -1;
  }

  let activeIndex = -1;
  let latestStart = -Infinity;

  for (let i = 0; i < stepStarts.length; i++) {
    const start = stepStarts[i];
    if (frame >= start && start >= latestStart) {
      latestStart = start;
      activeIndex = i;
    }
  }

  return activeIndex;
}
