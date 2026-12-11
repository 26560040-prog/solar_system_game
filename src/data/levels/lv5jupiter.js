export default {
  id: 5, w: 960, h: 560, start: [70, 280], goal: [890, 280],
  theme: { bg: ['#4a2a12', '#a8703a'], wall: '#6a3a1c', hazard: '#2a0e08' },
  rules: {},
  hint: 'Vortex wells pull you in (center is deadly). Ride the orange jet stream across the pit.',
  walls: [], hazards: [[440, 0, 120, 225], [440, 335, 120, 225]], movers: [],
  wells: [[260, 280, 190, 1800], [700, 140, 170, 1800], [700, 430, 170, 1800]],
  zones: [['jet', 440, 225, 120, 110, 2600, 0]],
};
