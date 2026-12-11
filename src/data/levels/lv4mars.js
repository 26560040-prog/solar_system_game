export default {
  id: 4, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#3a1408', '#7a3a20'], wall: '#5a2a1c', hazard: '#1a0804' },
  rules: { acc: 520, fric: 1.5, gust: { period: 8, dur: 3.5, fx: 450, fy: 0, color: '170,90,45' } },
  hint: 'Low gravity: you glide far. Dust storms push you sideways. Avoid the dark craters.',
  walls: [[250, 0, 40, 300], [500, 260, 40, 300], [740, 0, 40, 300]],
  hazards: [[330, 400, 100, 80], [580, 60, 100, 90], [820, 380, 90, 90], [330, 60, 90, 70]],
  movers: [], wells: [], zones: [],
};
