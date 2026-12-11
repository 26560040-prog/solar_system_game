export default {
  id: 2, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#3a2a05', '#6a4a10'], wall: '#7a5a1c', hazard: '#9bff3a' },
  rules: { reverse: { period: 5 }, fog: { r: 120, pr: 340, pt: 1.4, cd: 2.5 } },
  hint: 'Controls flip every 5s. Fog hides acid (green) — press SPACE for a sensor pulse.',
  walls: [[150, 0, 30, 400], [300, 160, 30, 400], [450, 0, 30, 400], [600, 160, 30, 400], [750, 0, 30, 400]],
  hazards: [[200, 250, 60, 50], [350, 250, 60, 60], [500, 260, 60, 60], [650, 300, 70, 60]],
  movers: [], wells: [], zones: [],
};
