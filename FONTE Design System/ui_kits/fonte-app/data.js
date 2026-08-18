window.FONTE_DATA = {
  athlete: { name: 'Alex', goal: 2 },
  session: {
    title: 'Full body A', date: 'MARDI 18 AOÛT', elapsed: '24:18',
    exercises: [
      { id: 'squat', name: 'Squat', note: '4 × 12 · 50 kg', sets: [
        { i: 1, w: 50, r: 12, rpe: 7, s: 'done' }, { i: 2, w: 50, r: 12, rpe: 8, s: 'done' },
        { i: 3, w: 52.5, r: 10, rpe: 9, s: 'active' }, { i: 4, w: 50, r: 12, s: 'todo' }] },
      { id: 'bench', name: 'Développé couché', note: '4 × 12 · 50 kg', sets: [
        { i: 1, w: 50, r: 12, rpe: 7, s: 'done' }, { i: 2, w: 50, r: 12, s: 'todo' },
        { i: 3, w: 50, r: 12, s: 'todo' }, { i: 4, w: 50, r: 12, s: 'todo' }] },
      { id: 'pullup', name: 'Tractions assistées', note: '10 reps · 25 kg d\'assistance', sets: [
        { i: 1, w: 25, r: 10, s: 'todo' }, { i: 2, w: 25, r: 9, s: 'todo' }, { i: 3, w: 25, r: 8, s: 'todo' }] },
      { id: 'dips', name: 'Dips assistées', note: '4 × 10 · 21 kg', sets: [
        { i: 1, w: 21, r: 10, s: 'todo' }, { i: 2, w: 21, r: 10, s: 'todo' },
        { i: 3, w: 21, r: 10, s: 'todo' }, { i: 4, w: 21, r: 10, s: 'todo' }] }
    ]
  },
  history: [
    { title: 'Full body B', when: 'IL Y A 4 JOURS', volume: '4 620 kg', dur: '46 min' },
    { title: 'Full body A', when: 'IL Y A 7 JOURS', volume: '4 480 kg', dur: '51 min' },
    { title: 'Full body B', when: 'IL Y A 11 JOURS', volume: '4 310 kg', dur: '44 min' }
  ],
  squatHistory: [42.5, 45, 45, 47.5, 50, 52.5]
};
