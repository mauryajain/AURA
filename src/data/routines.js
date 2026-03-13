/* ============================================
   AURA — Routine Data (MVP: Brushing Teeth)
   ============================================ */

export const brushingTeeth = {
  id: 'brushing-teeth',
  title: 'Brush Teeth',
  icon: '🪥',
  steps: [
    {
      id: 1,
      image: '/images/brush_wet.png',
      label: 'Wet your toothbrush',
      voiceText: 'First, put your toothbrush under the water to get it wet.',
    },
    {
      id: 2,
      image: '/images/brush_paste.png',
      label: 'Put toothpaste on the brush',
      voiceText: 'Now squeeze a small amount of toothpaste onto your brush.',
    },
    {
      id: 3,
      image: '/images/brush_front.png',
      label: 'Brush the front teeth',
      voiceText: 'Brush the front of your teeth gently. Up and down, up and down.',
    },
    {
      id: 4,
      image: '/images/brush_back.png',
      label: 'Brush the back teeth',
      voiceText: 'Now brush the back teeth on both sides. Nice and gentle.',
    },
    {
      id: 5,
      image: '/images/brush_tongue.png',
      label: 'Brush your tongue',
      voiceText: 'Gently brush your tongue. This keeps your breath fresh!',
    },
    {
      id: 6,
      emoji: '🚿', // Falling back to emoji for the last step
      label: 'Rinse and smile!',
      voiceText: 'Rinse your mouth with water and give yourself a big smile! Great job!',
    },
  ],
};

export const packBag = {
  id: 'pack-bag',
  title: 'Pack Bag',
  icon: '🎒',
  steps: [
    { id: 1, emoji: '📚', label: 'Put in your books', voiceText: 'Put your school books into your bag.' },
    { id: 2, emoji: '📝', label: 'Add your pencil case', voiceText: 'Make sure your pencil case is in the bag.' },
    { id: 3, emoji: '🥤', label: 'Pack your water bottle', voiceText: 'Put your water bottle in the side pocket.' },
    { id: 4, emoji: '🍎', label: 'Add your snack', voiceText: 'Put your snack box in the bag.' },
    { id: 5, emoji: '✅', label: 'Zip it up!', voiceText: 'Zip your bag closed. You are all set!' },
  ],
};

export const eatMeal = {
  id: 'eat-meal',
  title: 'Eat Meal',
  icon: '🍽️',
  steps: [
    { id: 1, emoji: '🪑', label: 'Sit at the table', voiceText: 'Find your seat at the table and sit down.' },
    { id: 2, emoji: '🍴', label: 'Pick up your spoon or fork', voiceText: 'Hold your spoon or fork in your hand.' },
    { id: 3, emoji: '🥄', label: 'Take small bites', voiceText: 'Take small bites and chew slowly.' },
    { id: 4, emoji: '🥤', label: 'Drink some water', voiceText: 'Take a sip of water between bites.' },
    { id: 5, emoji: '🧽', label: 'Wipe your mouth', voiceText: 'Use a napkin to wipe your mouth. Well done!' },
  ],
};

export const bedtime = {
  id: 'bedtime',
  title: 'Bedtime',
  icon: '🛌',
  steps: [
    { id: 1, emoji: '👕', label: 'Put on your pajamas', voiceText: 'Change into your comfortable pajamas.' },
    { id: 2, emoji: '🪥', label: 'Brush your teeth', voiceText: 'Go brush your teeth before bed.' },
    { id: 3, emoji: '📖', label: 'Read a story', voiceText: 'Pick a story to read or listen to.' },
    { id: 4, emoji: '🧸', label: 'Get your teddy', voiceText: 'Find your favorite stuffed animal.' },
    { id: 5, emoji: '💤', label: 'Close your eyes', voiceText: 'Lay down, close your eyes, and drift to sleep. Goodnight!' },
  ],
};

export const allRoutines = [brushingTeeth, packBag, eatMeal, bedtime];
