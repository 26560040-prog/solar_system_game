export default {
  id: 1, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#4a1d08', '#8a4a18'], wall: '#5a4a3c', hazard: '#ff5a2a' },
  rules: { heat: { up: 60, down: 80 } },
  hint: 'Stay in the dark-blue shade to cool down. Sunlight fills the heat meter!',
  walls: [[190, 0, 30, 230], [190, 330, 30, 230], [420, 0, 30, 120], [420, 440, 30, 120], [640, 150, 30, 260]],
  hazards: [], movers: [], wells: [],
  zones: [['shade', 0, 0, 170, 560], ['shade', 260, 200, 140, 160], ['shade', 500, 100, 110, 360], ['shade', 690, 30, 120, 150], ['shade', 830, 190, 130, 180]],
};
