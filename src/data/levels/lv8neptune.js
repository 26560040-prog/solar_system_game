export default {
  id: 8, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#050a30', '#4f5a9b'], wall: '#0d133c', hazard: '#7be7ff' },
  rules: { gust: { period: 3.2, dur: 1.2, fx: 2800, fy: 1600, color: '80,120,255' } },
  hint: 'Gusts blast you every ~3s: counter them. Posts and orbs hide inside dark pockets.',
  walls: [],
  hazards: [[0, 0, 960, 50], [0, 510, 960, 50], [260, 50, 40, 170], [260, 340, 40, 170], [520, 50, 40, 170], [520, 340, 40, 170], [760, 50, 40, 170], [760, 340, 40, 170]],
  movers: [[275, 240, 44, 44, 0, 60, 2.2, 0], [535, 240, 44, 44, 0, 60, 2.2, 2]],
  wells: [],
  zones: [['dark', 240, 50, 100, 460], ['dark', 500, 50, 100, 460], ['dark', 740, 50, 100, 460]],
};
