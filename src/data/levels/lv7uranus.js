export default {
  id: 7, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#0c3a4a', '#2a7a8a'], wall: '#3a8a9a', hazard: '#ffffff' },
  rules: { tilt: { period: 6 } },
  hint: 'The world rotates every 6s. Controls stay relative to your SCREEN — stay oriented!',
  walls: [[200, 0, 30, 340], [420, 220, 30, 340], [640, 0, 30, 340]],
  hazards: [[300, 100, 70, 70], [300, 400, 70, 70], [520, 300, 70, 70], [740, 200, 70, 70], [740, 420, 70, 70]],
  movers: [], wells: [], zones: [],
};
