// Web Audio: procedural BGM loop + button/game SFX. No audio files needed.
let ac, bgmG, sfxG, timer, step = 0, playing = false;
const vol = { bgm: 0.35, sfx: 0.6 };
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17];

function init() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    bgmG = ac.createGain(); sfxG = ac.createGain();
    bgmG.connect(ac.destination); sfxG.connect(ac.destination);
    bgmG.gain.value = vol.bgm * 0.3; sfxG.gain.value = vol.sfx;
  }
  if (ac.state === 'suspended') ac.resume();
}
function tone(f, d, type, dest, v = 0.3, delay = 0, slideTo) {
  const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + d);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + d);
}
const SFX = {
  click: () => tone(660, 0.08, 'square', sfxG, 0.15, 0, 990),
  hurt: () => tone(320, 0.3, 'sawtooth', sfxG, 0.25, 0, 80),
  pulse: () => tone(400, 0.5, 'sine', sfxG, 0.3, 0, 1200),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 'square', sfxG, 0.2, i * 0.12)),
  unlock: () => [784, 988, 1318].forEach((f, i) => tone(f, 0.2, 'triangle', sfxG, 0.3, i * 0.1)),
};
export const SoundEngine = {
  init,
  startBgm(root = 110) {
    init(); if (playing) return; playing = true;
    timer = setInterval(() => {
      const n = SCALE[(step * 3 + (step >> 2)) % 8];
      tone(root * 2 ** (n / 12) * 2, 0.5, 'triangle', bgmG, 0.35);
      if (step % 4 === 0) tone(root * 2 ** (SCALE[(step >> 2) % 5] / 12), 1.6, 'sine', bgmG, 0.4);
      step++;
    }, 320);
  },
  stopBgm() { playing = false; clearInterval(timer); },
  setBgmVolume(v) { vol.bgm = v; if (bgmG) bgmG.gain.value = v * 0.3; },
  setSfxVolume(v) { vol.sfx = v; if (sfxG) sfxG.gain.value = v; },
  sfx(name) { init(); if (SFX[name]) SFX[name](); },
};
