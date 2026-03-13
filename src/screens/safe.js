/* ============================================
   AURA — Safe Screen (Calm Escape)
   ============================================ */

import { navigate } from '../main.js';

let gradientAngle = 0;
let gradientInterval = null;

// Color stops for slowly shifting gradient
const gradientStops = [
  ['#E8E4F0', '#D1ECE5', '#EDE7F6'],
  ['#D1ECE5', '#F0E6F0', '#E0F0E8'],
  ['#F0E6F0', '#E8F0FA', '#F4ECE0'],
  ['#E8F0FA', '#E8E4F0', '#D1ECE5'],
];
let gradientIndex = 0;

export function renderSafe(container) {
  // Hide the safe float button when on safe screen
  const safeBtn = document.getElementById('safe-btn');
  if (safeBtn) safeBtn.classList.add('hidden');

  container.innerHTML = `
    <div class="safe-screen" id="safe-screen">
      <div class="safe-breath-circle"></div>
      <button class="safe-back-btn" id="safe-back" style="opacity: 0;">Go back</button>
    </div>
  `;

  // Set initial gradient
  updateGradient();

  // Slowly shift the gradient every 5 seconds
  gradientInterval = setInterval(() => {
    gradientIndex = (gradientIndex + 1) % gradientStops.length;
    updateGradient();
  }, 5000);

  // Show back button after 5 seconds
  setTimeout(() => {
    const backBtn = document.getElementById('safe-back');
    if (backBtn) {
      backBtn.style.opacity = '1';
    }
  }, 5000);

  // Back button
  document.getElementById('safe-back').addEventListener('click', () => {
    cleanup();
    navigate('home');
  });
}

function updateGradient() {
  const screen = document.getElementById('safe-screen');
  if (!screen) return;
  const stops = gradientStops[gradientIndex];
  screen.style.background = `linear-gradient(135deg, ${stops.join(', ')})`;
  screen.style.transition = 'background 4s ease-in-out';
}

export function cleanupSafe() {
  cleanup();
}

function cleanup() {
  if (gradientInterval) clearInterval(gradientInterval);
  gradientInterval = null;
  // Re-show the safe float button
  const safeBtn = document.getElementById('safe-btn');
  if (safeBtn) safeBtn.classList.remove('hidden');
}
