/* ============================================
   AURA — Parent / Caregiver Panel
   ============================================ */

import { navigate } from '../main.js';
import { allRoutines } from '../data/routines.js';
import { setSensitivity } from '../engine/distress.js';

let pinEntered = false;
const DEFAULT_PIN = '1234';

export function renderParent(container) {
  if (!pinEntered) {
    renderPinGate(container);
  } else {
    renderDashboard(container);
  }
}

/* ---- PIN Entry ---- */
function renderPinGate(container) {
  let pin = '';
  let error = '';

  function render() {
    container.innerHTML = `
      <div class="screen">
        <div class="pin-container">
          <p class="pin-title">Parent Access 🔒</p>
          <div class="pin-dots">
            ${[0,1,2,3].map(i => `
              <div class="pin-dot ${i < pin.length ? 'filled' : ''}"></div>
            `).join('')}
          </div>
          ${error ? `<p class="pin-error">${error}</p>` : ''}
          <div class="pin-pad" id="pin-pad">
            ${[1,2,3,4,5,6,7,8,9].map(n => `
              <button class="pin-key" data-key="${n}">${n}</button>
            `).join('')}
            <button class="pin-key" style="visibility: hidden;"></button>
            <button class="pin-key" data-key="0">0</button>
            <button class="pin-key delete" data-key="del">⌫</button>
          </div>
          <button class="back-link" id="pin-back" style="
            background: none; color: var(--color-text-muted); font-size: var(--font-size-sm);
            font-weight: var(--font-weight-semi); margin-top: var(--space-md); min-height: 44px;
          ">← Back home</button>
        </div>
      </div>
    `;

    container.querySelectorAll('.pin-key').forEach(key => {
      key.addEventListener('click', () => {
        const val = key.dataset.key;
        if (val === 'del') {
          pin = pin.slice(0, -1);
          error = '';
          render();
        } else if (pin.length < 4) {
          pin += val;
          error = '';
          render();
          if (pin.length === 4) {
            const stored = getStoredPIN();
            if (pin === stored) {
              pinEntered = true;
              renderDashboard(container);
            } else {
              error = 'Incorrect PIN. Try again.';
              pin = '';
              render();
            }
          }
        }
      });
    });

    document.getElementById('pin-back').addEventListener('click', () => {
      navigate('home');
    });
  }

  render();
}

/* ---- Dashboard ---- */
function renderDashboard(container) {
  const prefs = getPrefs();

  container.innerHTML = `
    <div class="parent-panel">
      <div class="parent-header">
        <h2>⚙️ Parent Settings</h2>
        <button class="parent-back-btn" id="parent-back">Back to Child View</button>
      </div>

      <!-- Routines Section -->
      <div class="parent-section">
        <h3>📋 Routines</h3>
        ${allRoutines.map(r => `
          <div class="parent-row">
            <label>${r.icon} ${r.title}</label>
            <label class="toggle">
              <input type="checkbox" data-routine="${r.id}" class="routine-toggle" ${prefs.disabledRoutines.includes(r.id) ? '' : 'checked'} />
              <span class="toggle-slider"></span>
            </label>
          </div>
        `).join('')}
      </div>

      <!-- Academics Section -->
      <div class="parent-section">
        <h3>📚 Academic Modules</h3>
        <div class="parent-row">
          <label>🔢 Counting Practice</label>
          <label class="toggle">
            <input type="checkbox" id="counting-toggle" ${prefs.countingEnabled ? 'checked' : ''} />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="parent-row">
          <label>Max number (1–10)</label>
          <div style="display: flex; align-items: center; gap: var(--space-sm);">
            <input type="range" class="range-slider" id="max-count" min="3" max="10" value="${prefs.maxCount}" />
            <span id="max-count-val" style="font-weight: bold; min-width: 24px; text-align: center;">${prefs.maxCount}</span>
          </div>
        </div>
      </div>

      <!-- Sensory Preferences -->
      <div class="parent-section">
        <h3>🌈 Sensory Preferences</h3>
        <div class="parent-row">
          <label>🔊 Sound enabled</label>
          <label class="toggle">
            <input type="checkbox" id="sound-toggle" ${prefs.soundEnabled ? 'checked' : ''} />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="parent-row">
          <label>🎯 Calm Mode sensitivity</label>
          <select id="calm-sensitivity" style="
            padding: var(--space-sm) var(--space-md);
            border-radius: var(--radius-md);
            border: 2px solid var(--color-bg-alt);
            font-size: var(--font-size-base);
            font-family: inherit;
            background: var(--color-surface);
            color: var(--color-text);
          ">
            <option value="low" ${prefs.calmSensitivity === 'low' ? 'selected' : ''}>Low</option>
            <option value="medium" ${prefs.calmSensitivity === 'medium' ? 'selected' : ''}>Medium</option>
            <option value="high" ${prefs.calmSensitivity === 'high' ? 'selected' : ''}>High</option>
          </select>
        </div>
      </div>

      <!-- Progress -->
      <div class="parent-section">
        <h3>📊 Progress</h3>
        <div id="progress-area"></div>
      </div>

      <!-- Change PIN -->
      <div class="parent-section">
        <h3>🔐 Change PIN</h3>
        <div class="parent-row">
          <label>New 4-digit PIN</label>
          <input type="password" id="new-pin" maxlength="4" pattern="[0-9]{4}" style="
            width: 80px; padding: var(--space-sm); border-radius: var(--radius-md);
            border: 2px solid var(--color-bg-alt); font-size: var(--font-size-md);
            text-align: center; font-family: inherit; background: var(--color-surface); color: var(--color-text);
          " />
        </div>
        <button id="save-pin-btn" style="
          margin-top: var(--space-sm); padding: var(--space-sm) var(--space-lg);
          border-radius: var(--radius-md); background: var(--color-lavender);
          color: #fff; font-size: var(--font-size-sm); font-weight: var(--font-weight-bold);
          min-height: 40px; border: none; cursor: pointer;
        ">Save PIN</button>
        <p id="pin-msg" style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: var(--space-xs);"></p>
      </div>
    </div>
  `;

  // Render progress heatmap
  renderProgress();

  // Event: back
  document.getElementById('parent-back').addEventListener('click', () => {
    pinEntered = false;
    navigate('home');
  });

  // Event: routine toggles
  container.querySelectorAll('.routine-toggle').forEach(toggle => {
    toggle.addEventListener('change', () => {
      const id = toggle.dataset.routine;
      const p = getPrefs();
      if (toggle.checked) {
        p.disabledRoutines = p.disabledRoutines.filter(r => r !== id);
      } else {
        if (!p.disabledRoutines.includes(id)) p.disabledRoutines.push(id);
      }
      savePrefs(p);
    });
  });

  // Event: counting toggle
  document.getElementById('counting-toggle').addEventListener('change', (e) => {
    const p = getPrefs();
    p.countingEnabled = e.target.checked;
    savePrefs(p);
  });

  // Event: max count slider
  const maxCountSlider = document.getElementById('max-count');
  const maxCountVal = document.getElementById('max-count-val');
  maxCountSlider.addEventListener('input', () => {
    maxCountVal.textContent = maxCountSlider.value;
    const p = getPrefs();
    p.maxCount = parseInt(maxCountSlider.value);
    savePrefs(p);
  });

  // Event: sound toggle
  document.getElementById('sound-toggle').addEventListener('change', (e) => {
    const p = getPrefs();
    p.soundEnabled = e.target.checked;
    savePrefs(p);
  });

  // Event: calm sensitivity
  document.getElementById('calm-sensitivity').addEventListener('change', (e) => {
    const p = getPrefs();
    p.calmSensitivity = e.target.value;
    savePrefs(p);
    setSensitivity(e.target.value);
  });

  // Event: save PIN
  document.getElementById('save-pin-btn').addEventListener('click', () => {
    const input = document.getElementById('new-pin');
    const msg = document.getElementById('pin-msg');
    if (input.value.length === 4 && /^\d{4}$/.test(input.value)) {
      localStorage.setItem('aura-pin', input.value);
      msg.textContent = 'PIN updated! ✓';
      msg.style.color = 'var(--color-success)';
      input.value = '';
    } else {
      msg.textContent = 'Please enter exactly 4 digits.';
      msg.style.color = 'var(--color-wrong)';
    }
  });
}

function renderProgress() {
  const area = document.getElementById('progress-area');
  if (!area) return;

  try {
    const log = JSON.parse(localStorage.getItem('aura-completions') || '[]');

    if (log.length === 0) {
      area.innerHTML = '<p style="color: var(--color-text-muted); font-size: var(--font-size-sm);">No activities completed yet.</p>';
      return;
    }

    // Get last 28 days
    const today = new Date();
    const days = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const count = log.filter(entry => entry.date === dateStr).length;
      days.push({ date: dateStr, count });
    }

    area.innerHTML = `
      <p style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-bottom: var(--space-sm);">
        Last 28 days — ${log.length} total completions
      </p>
      <div class="heatmap">
        ${days.map(d => {
          let level = '';
          if (d.count >= 3) level = 'level-3';
          else if (d.count >= 2) level = 'level-2';
          else if (d.count >= 1) level = 'level-1';
          return `<div class="heatmap-cell ${level}" title="${d.date}: ${d.count} activities"></div>`;
        }).join('')}
      </div>
    `;
  } catch {
    area.innerHTML = '<p style="color: var(--color-text-muted); font-size: var(--font-size-sm);">Unable to load progress.</p>';
  }
}

/* ---- Preferences ---- */
function getPrefs() {
  try {
    return JSON.parse(localStorage.getItem('aura-prefs') || 'null') || defaultPrefs();
  } catch {
    return defaultPrefs();
  }
}

function defaultPrefs() {
  return {
    disabledRoutines: [],
    countingEnabled: true,
    maxCount: 10,
    soundEnabled: true,
    calmSensitivity: 'medium',
  };
}

function savePrefs(prefs) {
  localStorage.setItem('aura-prefs', JSON.stringify(prefs));
}

function getStoredPIN() {
  return localStorage.getItem('aura-pin') || DEFAULT_PIN;
}

export function getParentPrefs() {
  return getPrefs();
}
