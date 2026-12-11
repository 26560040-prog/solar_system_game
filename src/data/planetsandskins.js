export const PLANETS = [
  { id: 1, key: 'mercury', name: 'Mercury', color: '#a89f94', size: 56, mapX: 560,
    intro: 'Closest planet to the Sun: roasting days (430°C), freezing nights, almost no atmosphere.',
    mission: 'Day/Night Heat Dash: sunlight overheats you. Dash between shaded crater pockets to cool down.' },
  { id: 2, key: 'venus', name: 'Venus', color: '#e0b060', size: 92, mapX: 900,
    intro: 'Hottest planet (465°C) with a crushing, acidic, cloudy atmosphere.',
    mission: 'Reverse & Visibility Maze: controls flip every few seconds and fog hides acid pools. Press SPACE for a sensor pulse.' },
  { id: 3, key: 'earth', name: 'Earth', color: '#3a7bd5', size: 100, mapX: 1250,
    intro: 'Our home: liquid water, a protective magnetic field and a breathable atmosphere.',
    mission: 'Balanced Checkpoint Run: ride the wind boosts, dodge storm clouds, hold SPACE for a shield and recharge it in green zones.' },
  { id: 4, key: 'mars', name: 'Mars', color: '#c1573a', size: 70, mapX: 1620,
    intro: 'The Red Planet: thin air, 38% of Earth gravity and planet-wide dust storms.',
    mission: 'Low-Grav & Dust Storm: floaty momentum, periodic storms push you sideways. Avoid craters.' },
  { id: 5, key: 'jupiter', name: 'Jupiter', color: '#d9a066', size: 220, mapX: 2070,
    intro: 'Gas giant with the strongest gravity and storms bigger than Earth (the Great Red Spot).',
    mission: 'Gravity Well & Storm Slingshot: escape vortex pulls and use jet streams to shoot across the gaps.' },
  { id: 6, key: 'saturn', name: 'Saturn', color: '#e4cf94', size: 170, mapX: 2620, ring: true,
    intro: 'Famous for its icy rings made of billions of rock and ice chunks.',
    mission: 'Ring Debris & Wind Lanes: slip between moving ring chunks while riding or fighting wind lanes.' },
  { id: 7, key: 'uranus', name: 'Uranus', color: '#8fe3e6', size: 120, mapX: 3100, ring: true,
    intro: 'Ice giant tilted ~98°, so it rolls around the Sun on its side.',
    mission: 'Tilted Axis: the whole world rotates every few seconds while your controls stay screen-relative.' },
  { id: 8, key: 'neptune', name: 'Neptune', color: '#2b3fb5', size: 116, mapX: 3520,
    intro: 'Dark, far and windy: supersonic winds above 2,000 km/h.',
    mission: 'Supersonic Gust Gauntlet: hold position against huge gusts, dodge hazards hidden in dark pockets.' },
];

// Skin i is themed for planet i and unlocked by clearing planet i-1. Palette order: [o,h,v,s,a,b,p,x]
export const SKINS = [
  { id: 1, name: 'Classic Astronaut', desc: 'Standard white suit.', pattern: 'none', pal: ['#1b1f2a', '#eef2f7', '#2b6cb0', '#c9d1dc', '#e0552b', '#8892a0', '#5b6573', '#c9d1dc'] },
  { id: 2, name: 'Venus Heat-Shield', desc: 'Heat-proof plating with scorch stripes.', pattern: 'stripe', pal: ['#2a1206', '#e8913a', '#ffd66b', '#b8561c', '#ffe9a8', '#6b3a1a', '#8a3d12', '#7a2e0c'] },
  { id: 3, name: 'Earth Explorer', desc: 'Ocean blue with cloud dots.', pattern: 'dots', pal: ['#10243f', '#f2f6fa', '#bfe8ff', '#2f7fd0', '#3fae5a', '#2c5a8a', '#245a9e', '#ffffff'] },
  { id: 4, name: 'Mars Dust Rover', desc: 'Rust-colored, dust-sealed checker suit.', pattern: 'check', pal: ['#2b110a', '#e0a07a', '#3a2418', '#c1573a', '#f0c27a', '#7a3320', '#8f3a24', '#a64a30'] },
  { id: 5, name: 'Jupiter Storm', desc: 'Banded like the cloud tops.', pattern: 'stripe', pal: ['#2e1a0e', '#f1dcb8', '#5a2a1a', '#d9a066', '#c0472f', '#8c5a3c', '#8c5a3c', '#f2e6cf'] },
  { id: 6, name: 'Saturn Ring Runner', desc: 'Golden ring-stripe suit.', pattern: 'stripe', pal: ['#3a3018', '#f6eed4', '#4a4a7a', '#e4cf94', '#b99b52', '#a58a4a', '#a58a4a', '#c4a85a'] },
  { id: 7, name: 'Uranus Ice', desc: 'Frosted cyan thermal suit.', pattern: 'check', pal: ['#0f3a44', '#e3fbfc', '#1d5d73', '#8fe3e6', '#ffffff', '#5bb8c0', '#5bb8c0', '#bff3f5'] },
  { id: 8, name: 'Neptune Deep', desc: 'Deep-blue storm armor with glow dots.', pattern: 'dots', pal: ['#050a30', '#5b7cf0', '#0a1146', '#2b3fb5', '#7be7ff', '#1c2a80', '#1c2a80', '#7be7ff'] },
];

// 16x16 template, each pixel doubled to 32x32.  o outline, h helmet, v visor, s suit, a accent, b boots/gloves, p backpack
const TEMPLATE = [
  '....oooooooo....', '...ohhhhhhhho...', '..ohhhhhhhhhho..', '..ohvvvvvvvvho..',
  '..ohvvvvvvvvho..', '..ohhvvvvvvhho..', '...ohhhhhhhho...', '..ooassssssaoo..',
  '.oppsssaassspo..', '.oppsssaassspo..', '.obbssssssssbbo.', '..oossssssssoo..',
  '...osssoossso...', '...obbboobbbo...', '..ooooo..ooooo..', '................',
];
const KEYS = ['o', 'h', 'v', 's', 'a', 'b', 'p', 'x'];

export function buildSpriteMatrix(skin) {
  const col = Object.fromEntries(KEYS.map((k, i) => [k, skin.pal[i]]));
  const m = [];
  for (let Y = 0; Y < 32; Y++) {
    const row = [];
    for (let X = 0; X < 32; X++) {
      const c = TEMPLATE[Y >> 1][X >> 1];
      let v = col[c] || null;
      if (c === 's') {
        const p = skin.pattern;
        if ((p === 'stripe' && Y % 6 < 2) || (p === 'dots' && X % 4 === 1 && Y % 4 === 1) || (p === 'check' && ((X >> 1) + (Y >> 1)) % 2 === 0)) v = col.x;
      }
      row.push(v);
    }
    m.push(row);
  }
  return m;
}
export const MATRICES = SKINS.map(buildSpriteMatrix);
