/* ============================================
   AURA — Completion Screen
   ============================================ */

import { navigate } from '../main.js';

const gardenItems = ['🌸', '🌻', '🌷', '🌺', '🌼', '🌹', '🪻', '💐', '🌿', '🍀', '⭐', '✨', '💫', '🦋', '🌈'];

export function renderComplete(container, params = {}) {
  const title = params.title || 'Activity';
  const icon = params.icon || '⭐';

  // Record completion in localStorage garden
  addGardenItem();
  recordCompletion(title);

  const garden = getGarden();

  container.innerHTML = `
    <div class="completion-screen">
      <div class="completion-star">${icon === '🔢' ? '🌟' : '⭐'}</div>
      <p class="completion-message">Great job! 🎉</p>
      <p style="font-size: var(--font-size-md); color: var(--color-text-light); font-weight: var(--font-weight-semi);">
        You finished <strong>${title}</strong>!
      </p>

      ${garden.length > 0 ? `
        <div>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin-bottom: var(--space-sm); font-weight: var(--font-weight-semi);">
            Your garden is growing! 🌱
          </p>
          <div class="completion-garden">
            ${garden.map((item, i) => `
              <span class="garden-item" style="animation-delay: ${i * 0.08}s">${item}</span>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <button class="action-btn success" id="go-home-btn" style="opacity: 0; transition: opacity 0.5s ease-out;">
        Go Home 🏠
      </button>
    </div>
  `;

  // Delay showing go home button
  setTimeout(() => {
    const btn = document.getElementById('go-home-btn');
    if (btn) btn.style.opacity = '1';
  }, 2000);

  document.getElementById('go-home-btn').addEventListener('click', () => {
    navigate('home');
  });
}

function addGardenItem() {
  const garden = getGarden();
  const newItem = gardenItems[garden.length % gardenItems.length];
  garden.push(newItem);
  localStorage.setItem('aura-garden', JSON.stringify(garden));
}

function getGarden() {
  try {
    return JSON.parse(localStorage.getItem('aura-garden') || '[]');
  } catch {
    return [];
  }
}

function recordCompletion(title) {
  try {
    const log = JSON.parse(localStorage.getItem('aura-completions') || '[]');
    log.push({ title, date: new Date().toISOString().split('T')[0], time: Date.now() });
    localStorage.setItem('aura-completions', JSON.stringify(log));
  } catch { /* silent */ }
}
