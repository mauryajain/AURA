/* ============================================
   AURA — Main Application Shell & Router
   ============================================ */

import { renderHome } from './screens/home.js';
import { renderRoutine } from './screens/routine.js';
import { renderCounting } from './screens/counting.js';
import { renderSafe, cleanupSafe } from './screens/safe.js';
import { renderComplete } from './screens/complete.js';
import { renderParent, getParentPrefs } from './screens/parent.js';
import { startMonitoring, stopMonitoring, setDistressCallback, recordTap, recordNavigation, setSensitivity } from './engine/distress.js';
import { activateCalmMode, initCalmControls } from './engine/calm.js';

// ---- State ----
let currentScreen = 'home';
let screenParams = {};

const app = () => document.getElementById('app');

// ---- Router ----
export function navigate(screen, params = {}) {
  const container = app();
  const currentScreenEl = container ? container.querySelector('.screen') : null;

  const performNavigation = () => {
    // Cleanup previous screen
    if (currentScreen === 'safe') cleanupSafe();

    currentScreen = screen;
    screenParams = params;

    // Update hash without triggering hashchange
    history.replaceState(null, '', `#${screen}`);

    // Record navigation for distress detection
    recordNavigation();

    render();
  };

  if (currentScreenEl) {
    // Wait for fade out animation
    currentScreenEl.classList.add('fade-out');
    setTimeout(performNavigation, 800); // Matches --transition-base duration
  } else {
    performNavigation();
  }
}

function render() {
  const container = app();
  if (!container) return;

  // Toggle safe button visibility
  const safeBtn = document.getElementById('safe-btn');
  const isChildScreen = ['home', 'routine', 'counting', 'complete'].includes(currentScreen);
  if (safeBtn) {
    safeBtn.classList.toggle('hidden', !isChildScreen || currentScreen === 'complete');
  }

  switch (currentScreen) {
    case 'home':
      renderHome(container);
      break;
    case 'routine':
      renderRoutine(container, screenParams);
      break;
    case 'counting':
      renderCounting(container);
      break;
    case 'safe':
      renderSafe(container);
      break;
    case 'complete':
      renderComplete(container, screenParams);
      break;
    case 'parent':
      renderParent(container);
      break;
    default:
      renderHome(container);
  }
}

// ---- Initialization ----
function init() {
  // Init calm mode controls (overlay buttons)
  initCalmControls();

  // Set distress callback → activates calm mode
  setDistressCallback(() => {
    activateCalmMode();
  });

  // Load sensitivity preference
  const prefs = getParentPrefs();
  setSensitivity(prefs.calmSensitivity);

  // Start monitoring
  startMonitoring();

  // Global tap recording on body
  document.body.addEventListener('click', () => {
    recordTap();
  }, { passive: true });

  // Safe button
  const safeBtn = document.getElementById('safe-btn');
  if (safeBtn) {
    safeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navigate('safe');
    });
  }

  // Parse initial hash
  const hash = location.hash.replace('#', '') || 'home';
  currentScreen = hash;
  render();
}

// Boot
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
