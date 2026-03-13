/* ============================================
   AURA — Home Screen
   ============================================ */

import { navigate } from '../main.js';
import { allRoutines } from '../data/routines.js';

const activityColors = [
  'linear-gradient(135deg, #EDE7F6, #D1C4E9)',
  'linear-gradient(135deg, #E0F7FA, #B2EBF2)',
  'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
  'linear-gradient(135deg, #FCE4EC, #F8BBD0)',
  'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
];

export function renderHome(container) {
  const activities = [
    ...allRoutines.map(r => ({ type: 'routine', id: r.id, icon: r.icon, label: r.title })),
    { type: 'counting', id: 'counting', icon: '🔢', label: 'Counting' },
  ];

  let longPressTimer = null;

  container.innerHTML = `
    <div class="screen">
      <div class="home-header">
        <div class="home-logo">🌈</div>
        <h1 class="home-title">AURA</h1>
        <p class="home-subtitle">What would you like to do?</p>
      </div>
      <div class="activity-list" id="activity-list">
        ${activities.map((a, i) => `
          <button class="activity-card" data-type="${a.type}" data-id="${a.id}" id="card-${a.id}">
            <div class="activity-card-icon" style="background: ${activityColors[i % activityColors.length]}">${a.icon}</div>
            <span class="activity-card-label">${a.label}</span>
          </button>
        `).join('')}
      </div>
      <div class="home-settings-area">
        <button class="settings-btn" id="settings-btn" aria-label="Parent settings">⚙️</button>
      </div>
    </div>
  `;

  // Activity card clicks
  container.querySelectorAll('.activity-card').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.dataset.type;
      const id = card.dataset.id;
      if (type === 'routine') {
        navigate('routine', { routineId: id });
      } else if (type === 'counting') {
        navigate('counting');
      }
    });
  });

  // Long-press gear for parent panel
  const settingsBtn = document.getElementById('settings-btn');
  if (settingsBtn) {
    settingsBtn.addEventListener('mousedown', startLongPress);
    settingsBtn.addEventListener('touchstart', startLongPress, { passive: true });
    settingsBtn.addEventListener('mouseup', cancelLongPress);
    settingsBtn.addEventListener('mouseleave', cancelLongPress);
    settingsBtn.addEventListener('touchend', cancelLongPress);
    settingsBtn.addEventListener('touchcancel', cancelLongPress);
  }

  function startLongPress() {
    longPressTimer = setTimeout(() => {
      navigate('parent');
    }, 800);
  }

  function cancelLongPress() {
    if (longPressTimer) clearTimeout(longPressTimer);
  }
}
