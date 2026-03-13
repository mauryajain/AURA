/* ============================================
   AURA — Distress Detection Engine
   Monitors behavioral signals to detect anxiety
   ============================================ */

const WINDOW_MS = 8000;          // sliding window duration
const TAP_THRESHOLD = 5;         // rapid taps in TAP_WINDOW_MS
const TAP_WINDOW_MS = 1500;
const INACTIVITY_MS = 15000;     // no interaction timeout
const WRONG_STREAK_LIMIT = 3;    // consecutive wrong answers
const NAV_THRESHOLD = 4;         // screen switches in NAV_WINDOW_MS
const NAV_WINDOW_MS = 6000;

let tapTimes = [];
let navTimes = [];
let wrongStreak = 0;
let inactivityTimer = null;
let distressScore = 0;
const TRIGGER_THRESHOLD = 3;     // score to trigger calm mode
let onDistress = null;
let active = false;

// Sensitivity multiplier: low = 0.5, med = 1, high = 1.5
let sensitivity = 1;

export function setSensitivity(level) {
  if (level === 'low') sensitivity = 0.5;
  else if (level === 'high') sensitivity = 1.5;
  else sensitivity = 1;
}

export function setDistressCallback(callback) {
  onDistress = callback;
}

function addScore(amount) {
  distressScore += amount * sensitivity;
  if (distressScore >= TRIGGER_THRESHOLD && onDistress) {
    distressScore = 0; // reset so it doesn't fire repeatedly
    onDistress();
  }
}

function pruneByTime(arr, windowMs) {
  const cutoff = Date.now() - windowMs;
  while (arr.length > 0 && arr[0] < cutoff) arr.shift();
}

export function recordTap() {
  if (!active) return;
  resetInactivity();
  const now = Date.now();
  tapTimes.push(now);
  pruneByTime(tapTimes, TAP_WINDOW_MS);
  if (tapTimes.length >= TAP_THRESHOLD) {
    addScore(1.5);
    tapTimes = [];
  }
}

export function recordNavigation() {
  if (!active) return;
  resetInactivity();
  const now = Date.now();
  navTimes.push(now);
  pruneByTime(navTimes, NAV_WINDOW_MS);
  if (navTimes.length >= NAV_THRESHOLD) {
    addScore(1.5);
    navTimes = [];
  }
}

export function recordWrongAnswer() {
  if (!active) return;
  wrongStreak++;
  if (wrongStreak >= WRONG_STREAK_LIMIT) {
    addScore(2);
    wrongStreak = 0;
  }
}

export function recordCorrectAnswer() {
  wrongStreak = 0;
  // Correct answers reduce distress
  distressScore = Math.max(0, distressScore - 0.5);
}

function onInactivity() {
  if (!active) return;
  addScore(1);
  startInactivity();
}

function resetInactivity() {
  if (inactivityTimer) clearTimeout(inactivityTimer);
  startInactivity();
}

function startInactivity() {
  if (!active) return;
  inactivityTimer = setTimeout(onInactivity, INACTIVITY_MS);
}

export function startMonitoring() {
  active = true;
  distressScore = 0;
  wrongStreak = 0;
  tapTimes = [];
  navTimes = [];
  startInactivity();
}

export function stopMonitoring() {
  active = false;
  if (inactivityTimer) clearTimeout(inactivityTimer);
  inactivityTimer = null;
}

export function resetDistress() {
  distressScore = 0;
  wrongStreak = 0;
  tapTimes = [];
  navTimes = [];
}
