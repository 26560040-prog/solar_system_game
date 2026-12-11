export default {
  id: 6, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#2a2410', '#5a4a24'], wall: '#6a5a30', hazard: '#bfe8ff' },
  rules: {},
  hint: 'Time your crossing between moving ring chunks. Top lane = tail wind, bottom lane = head wind.',
  walls: [], hazards: [],
  movers: [[200, 225, 60, 110, 0, 190, 1.3, 0], [340, 225, 60, 110, 0, 190, 1.3, 3.14], [480, 225, 60, 110, 0, 190, 1.3, 0], [620, 225, 60, 110, 0, 190, 1.3, 3.14], [760, 225, 60, 110, 0, 190, 1.3, 0]],
  wells: [],
  zones: [['wind', 0, 0, 960, 110, 1000, 0], ['wind', 0, 450, 960, 110, -1000, 0]],
};
