export default {
  id: 3, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#0c2a55', '#1d6a4a'], wall: '#2c4a3a', hazard: '#ffffff' },
  rules: { shield: { drain: 40, regen: 4, recharge: 30 } },
  hint: 'Hold SPACE for a shield against storm clouds (drains energy). Recharge in green zones; yellow = checkpoint.',
  walls: [[230, 0, 30, 150], [230, 410, 30, 150], [560, 0, 30, 150], [560, 410, 30, 150]],
  hazards: [],
  movers: [[330, 40, 80, 80, 0, 360, 1.3, 0], [330, 440, 80, 80, 0, -360, 1.3, 1], [680, 100, 80, 80, 0, 300, 1.0, 2], [680, 400, 80, 80, 0, -300, 1.0, 0.5]],
  wells: [],
  zones: [['wind', 120, 200, 200, 160, 1300, 0], ['wind', 620, 200, 200, 160, 1300, 0], ['check', 470, 230, 60, 100], ['recharge', 600, 20, 90, 90], ['recharge', 600, 450, 90, 90], ['recharge', 120, 20, 90, 90]],
};
