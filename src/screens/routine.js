/* ============================================
   AURA — Routine Flow Screen
   ============================================ */

import { navigate } from '../main.js';
import { allRoutines } from '../data/routines.js';
import { recordTap } from '../engine/distress.js';

let currentStep = 0;
let routine = null;

export function renderRoutine(container, params = {}) {
  const routineId = params.routineId || 'brushing-teeth';
  routine = allRoutines.find(r => r.id === routineId) || allRoutines[0];
  currentStep = 0;
  renderStep(container);
}

function renderStep(container) {
  const step = routine.steps[currentStep];
  const total = routine.steps.length;

  container.innerHTML = `
    <div class="screen">
      <div class="progress-dots" id="progress-dots">
        ${routine.steps.map((_, i) => `
          <div class="progress-dot ${i < currentStep ? 'done' : ''} ${i === currentStep ? 'active' : ''}"></div>
        `).join('')}
      </div>

      <div class="step-display">
        <div class="step-illustration" id="step-illust">
          ${step.image ? `<img src="${step.image}" alt="${step.label}" style="width: 100%; height: 100%; object-fit: contain; border-radius: var(--radius-xl);" />` : step.emoji}
        </div>
        <p class="step-label">${step.label}</p>
        <button class="voice-btn" id="voice-btn" aria-label="Hear instruction">🔊</button>
      </div>

      <button class="action-btn" id="done-btn">
        ${currentStep < total - 1 ? 'Done ✓' : 'Finish! 🌟'}
      </button>

      <button class="back-link" id="routine-back" style="
        background: none; color: var(--color-text-muted); font-size: var(--font-size-sm);
        font-weight: var(--font-weight-semi); margin-top: var(--space-sm); min-height: 44px;
      ">← Back home</button>
    </div>
  `;

  // Done / Next button
  const doneBtn = document.getElementById('done-btn');
  doneBtn.addEventListener('click', () => {
    if (doneBtn.disabled) return;
    doneBtn.disabled = true; // Prevent double clicks during transition
    recordTap();

    const screenEl = container.querySelector('.screen');
    if (screenEl) {
      screenEl.classList.add('fade-out');
    }

    setTimeout(() => {
      if (currentStep < total - 1) {
        currentStep++;
        renderStep(container);
      } else {
        // Completed!
        navigate('complete', { title: routine.title, icon: routine.icon });
      }
    }, 800); // Matches --transition-base duration
  });

  // Voice button
  const voiceBtn = document.getElementById('voice-btn');
  voiceBtn.addEventListener('click', () => {
    speakText(step.voiceText);
  });

  // Back button
  document.getElementById('routine-back').addEventListener('click', () => {
    navigate('home');
  });
}

function speakText(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1.1;
    utterance.volume = 0.8;
    window.speechSynthesis.speak(utterance);
  }
}
