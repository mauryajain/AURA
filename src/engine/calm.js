/* ============================================
   AURA — Calm Mode Controller
   ============================================ */

import { stopMonitoring, startMonitoring, resetDistress } from './distress.js';
import { navigate } from '../main.js';

let calmActive = false;
let calmStyleTimer = null;
const CALM_STYLE_DURATION = 30000; // keep calm styling for 30s after continue
const overlay = () => document.getElementById('calm-overlay');
const body = () => document.body;

export function isCalmActive() {
  return calmActive;
}

export function activateCalmMode() {
  if (calmActive) return;
  calmActive = true;

  // Show overlay
  const el = overlay();
  if (el) {
    el.classList.remove('hidden');
    el.setAttribute('aria-hidden', 'false');
  }

  // Add calm class to body
  body().classList.add('calm');

  // Pause distress monitoring during calm
  stopMonitoring();
}

export function deactivateCalmMode(goToSafe = false) {
  calmActive = false;

  // Hide overlay
  const el = overlay();
  if (el) {
    el.classList.add('hidden');
    el.setAttribute('aria-hidden', 'true');
  }

  if (goToSafe) {
    body().classList.remove('calm');
    navigate('safe');
  } else {
    // Keep calm styling for a while then gradually remove
    if (calmStyleTimer) clearTimeout(calmStyleTimer);
    calmStyleTimer = setTimeout(() => {
      body().classList.remove('calm');
    }, CALM_STYLE_DURATION);
  }

  // Reset and restart monitoring
  resetDistress();
  startMonitoring();
}

export function initCalmControls() {
  const continueBtn = document.getElementById('calm-continue');
  const breakBtn = document.getElementById('calm-break');

  if (continueBtn) {
    continueBtn.addEventListener('click', () => deactivateCalmMode(false));
  }
  if (breakBtn) {
    breakBtn.addEventListener('click', () => deactivateCalmMode(true));
  }
}
