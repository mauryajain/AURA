/* ============================================
   AURA — Counting Practice Screen (MVP)
   ============================================ */

import { navigate } from '../main.js';
import { recordTap, recordWrongAnswer, recordCorrectAnswer } from '../engine/distress.js';

const TOTAL_QUESTIONS = 5;
const MAX_COUNT = 10;
const EMOJIS = ['🍎', '🌟', '🐱', '🌸', '🐟', '🦋', '🎈', '🍊', '🐶', '🌻'];

let questionIndex = 0;
let currentAnswer = 0;
let answered = false;

export function renderCounting(container) {
  questionIndex = 0;
  renderQuestion(container);
}

function generateQuestion() {
  const count = Math.floor(Math.random() * MAX_COUNT) + 1; // 1–10
  const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  const options = generateOptions(count);
  return { count, emoji, options };
}

function generateOptions(correct) {
  const opts = new Set([correct]);
  while (opts.size < 3) {
    let distractor = correct + (Math.random() < 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
    distractor = Math.max(1, Math.min(MAX_COUNT + 2, distractor));
    opts.add(distractor);
  }
  return shuffle([...opts]);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderQuestion(container) {
  answered = false;
  const q = generateQuestion();
  currentAnswer = q.count;

  container.innerHTML = `
    <div class="screen">
      <div class="progress-dots">
        ${Array.from({ length: TOTAL_QUESTIONS }, (_, i) => `
          <div class="progress-dot ${i < questionIndex ? 'done' : ''} ${i === questionIndex ? 'active' : ''}"></div>
        `).join('')}
      </div>

      <p class="question-text">How many ${q.emoji} do you see?</p>

      <div class="counting-objects" id="counting-objects">
        ${Array.from({ length: q.count }, () => `
          <span class="counting-object">${q.emoji}</span>
        `).join('')}
      </div>

      <div class="answer-grid" id="answer-grid">
        ${q.options.map(opt => `
          <button class="answer-btn" data-value="${opt}" id="ans-${opt}">${opt}</button>
        `).join('')}
      </div>

      <button class="back-link" id="counting-back" style="
        background: none; color: var(--color-text-muted); font-size: var(--font-size-sm);
        font-weight: var(--font-weight-semi); margin-top: var(--space-sm); min-height: 44px;
      ">← Back home</button>
    </div>
  `;

  // Answer buttons
  container.querySelectorAll('.answer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      recordTap();
      const value = parseInt(btn.dataset.value);

      if (value === currentAnswer) {
        answered = true;
        btn.classList.add('correct');
        recordCorrectAnswer();

        // Brief pause then next
        setTimeout(() => {
          questionIndex++;
          if (questionIndex < TOTAL_QUESTIONS) {
            renderQuestion(container);
          } else {
            navigate('complete', { title: 'Counting Practice', icon: '🔢' });
          }
        }, 900);
      } else {
        btn.classList.add('wrong');
        recordWrongAnswer();
        // Remove wrong class after animation
        setTimeout(() => btn.classList.remove('wrong'), 500);
      }
    });
  });

  // Back
  document.getElementById('counting-back').addEventListener('click', () => {
    navigate('home');
  });
}
