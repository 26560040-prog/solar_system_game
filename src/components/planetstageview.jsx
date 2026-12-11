import { useEffect, useRef } from 'react';
import { LEVELS } from '../data/levels/index.js';
import { PLANETS, MATRICES } from '../data/planetsandskins.js';
import { makeSpriteCanvas } from './astronautsprite.jsx';
import { SoundEngine } from '../utils/soundengine.js';
import TouchControls from './touchcontrols.jsx';

const HB = 14;            // half hitbox
const SZ = 76;            // sprite size in canvas px (~2cm on a typical screen)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hit = (px, py, [x, y, w, h]) => px + HB > x && px - HB < x + w && py + HB > y && py - HB < y + h;
const inside = (px, py, [x, y, w, h]) => px > x && px < x + w && py > y && py < y + h;
const mv = (m, t) => [m[0] + m[4] * Math.sin(t * m[6] + m[7]), m[1] + m[5] * Math.sin(t * m[6] + m[7]), m[2], m[3]];
const ZC = { shade: 'rgba(20,40,110,.55)', recharge: 'rgba(60,220,120,.35)', wind: 'rgba(255,255,255,.1)', jet: 'rgba(255,170,60,.3)', check: 'rgba(255,230,80,.25)' };

export default function PlanetStageView({ level, skinId, paused, onWin, onExit }) {
  const cvs = useRef(null), pausedRef = useRef(paused), spriteRef = useRef(null), cb = useRef({});
  const pad = useRef(new Set());
  pausedRef.current = paused; cb.current = { onWin, onExit };
  spriteRef.current = spriteRef.current || makeSpriteCanvas(MATRICES[skinId - 1]);
  useEffect(() => { spriteRef.current = makeSpriteCanvas(MATRICES[skinId - 1]); }, [skinId]);

  useEffect(() => {
    const L = LEVELS[level], R = L.rules, c = cvs.current, g = c.getContext('2d');
    c.width = L.w; c.height = L.h;
    const keys = new Set();
    const stars = Array.from({ length: 70 }, (_, i) => [(i * 137) % L.w, (i * 71) % L.h, 1 + (i % 3)]);
    const S = { x: L.start[0], y: L.start[1], vx: 0, vy: 0, t: 0, heat: 0, energy: 100, pulse: 0, cd: 0, ang: 0, deaths: 0, msg: '', msgT: 0, cp: L.start, won: false, gustA: 0 };

    const die = (why) => {
      SoundEngine.sfx('hurt'); S.deaths++; S.x = S.cp[0]; S.y = S.cp[1]; S.vx = S.vy = 0; S.heat = 0; S.msg = why; S.msgT = 1.5;
    };
    const step = (dt) => {
      S.t += dt; const t = S.t;
      const key = (...k) => k.some((x) => keys.has(x));
      const key = (...k) => k.some((x) => keys.has(x) || pad.current.has(x));
      let ix = (key('arrowright', 'd') ? 1 : 0) - (key('arrowleft', 'a') ? 1 : 0);
      let iy = (key('arrowdown', 's') ? 1 : 0) - (key('arrowup', 'w') ? 1 : 0);
      S.rev = !!R.reverse && Math.floor(t / R.reverse.period) % 2 === 1;
      S.warn = !!R.reverse && (t % R.reverse.period) > R.reverse.period - 1;
      if (S.rev) { ix = -ix; iy = -iy; }
      if (R.tilt) {
        S.ang += (Math.floor(t / R.tilt.period) * Math.PI / 2 - S.ang) * Math.min(1, dt * 3);
        const co = Math.cos(S.ang), si = Math.sin(S.ang);
        [ix, iy] = [ix * co + iy * si, -ix * si + iy * co];
      }
      const acc = R.acc ?? 2200, fric = R.fric ?? 9;
      let ax = ix * acc, ay = iy * acc;
      let rech = false;
      for (const z of L.zones) {
        const [ty, x, y, w, h, fx = 0, fy = 0] = z;
        if (!inside(S.x, S.y, [x, y, w, h])) continue;
        if (ty === 'wind' || ty === 'jet') { ax += fx; ay += fy; }
        if (ty === 'check') S.cp = [x + w / 2, y + h / 2];
        if (ty === 'recharge') rech = true;
      }
      for (const [wx, wy, r, k] of L.wells) {
        const d = Math.hypot(wx - S.x, wy - S.y);
        if (d < 20) { die('Sucked into the vortex!'); return; }
        if (d < r) { const f = k * (1 - d / r); ax += (wx - S.x) / d * f; ay += (wy - S.y) / d * f; }
      }
      const W = R.gust;
      if (W) {
        const cyc = Math.floor(t / W.period); S.gust = (t % W.period) > W.period - W.dur;
        if (S.gust) { ax += W.fx * (cyc % 2 ? -1 : 1); ay += W.fy * (cyc % 4 < 2 ? 1 : -1); }
        S.gustA += ((S.gust ? 1 : 0) - S.gustA) * Math.min(1, dt * 4);
      }
      if (R.shield) {
        S.shield = key(' ') && S.energy > 0;
        S.energy = clamp(S.energy + (R.shield.regen + (rech ? R.shield.recharge : 0) - (S.shield ? R.shield.drain : 0)) * dt, 0, 100);
      }
      if (R.fog) {
        S.cd -= dt; S.pulse -= dt;
        if (key(' ') && S.cd <= 0) { S.pulse = R.fog.pt; S.cd = R.fog.cd; SoundEngine.sfx('pulse'); }
      }
      if (R.heat) {
        const shade = L.zones.some((z) => z[0] === 'shade' && inside(S.x, S.y, [z[1], z[2], z[3], z[4]]));
        S.heat = clamp(S.heat + (shade ? -R.heat.down : R.heat.up) * dt, 0, 100);
        if (S.heat >= 100) { die('Overheated!'); return; }
      }
      S.vx = (S.vx + ax * dt) * Math.exp(-fric * dt); S.vy = (S.vy + ay * dt) * Math.exp(-fric * dt);
      const blocked = (x, y) => L.walls.some((w) => hit(x, y, w));
      const nx = S.x + S.vx * dt; if (!blocked(nx, S.y)) S.x = nx; else S.vx = 0;
      const ny = S.y + S.vy * dt; if (!blocked(S.x, ny)) S.y = ny; else S.vy = 0;
      S.x = clamp(S.x, HB, L.w - HB); S.y = clamp(S.y, HB, L.h - HB);
      if (L.hazards.some((h) => hit(S.x, S.y, h))) { die('Hazard!'); return; }
      if (!S.shield && L.movers.some((m) => hit(S.x, S.y, mv(m, t)))) { die('Hit by debris!'); return; }
      if (S.msgT > 0) S.msgT -= dt;
      if (hit(S.x, S.y, [L.goal[0] - 32, L.goal[1] - 32, 64, 64])) { S.won = true; SoundEngine.sfx('win'); cb.current.onWin(); }
    };

    const bar = (x, y, v, color, label) => {
      g.fillStyle = '#000a'; g.fillRect(x, y, 160, 14); g.fillStyle = color; g.fillRect(x + 2, y + 2, 156 * v / 100, 10);
      g.fillStyle = '#fff'; g.font = '11px monospace'; g.fillText(label, x + 168, y + 11);
    };
    const draw = () => {
      g.fillStyle = '#000'; g.fillRect(0, 0, L.w, L.h);
      g.save();
      if (R.tilt) {
        const cs = Math.abs(Math.cos(S.ang)), sn = Math.abs(Math.sin(S.ang));
        const sc = Math.min(L.w / (L.w * cs + L.h * sn), L.h / (L.w * sn + L.h * cs));
        g.translate(L.w / 2, L.h / 2); g.rotate(S.ang); g.scale(sc, sc); g.translate(-L.w / 2, -L.h / 2);
      }
      const bg = g.createLinearGradient(0, 0, 0, L.h); bg.addColorStop(0, L.theme.bg[0]); bg.addColorStop(1, L.theme.bg[1]);
      g.fillStyle = bg; g.fillRect(0, 0, L.w, L.h);
      g.fillStyle = 'rgba(255,255,255,.4)'; stars.forEach((s) => g.fillRect(s[0], s[1], s[2], s[2]));
      g.font = '22px monospace'; g.textAlign = 'center';
      L.zones.forEach(([ty, x, y, w, h, fx = 0, fy = 0]) => {
        if (ty === 'dark') return;
        g.fillStyle = ZC[ty]; g.fillRect(x, y, w, h);
        if (ty === 'wind' || ty === 'jet') {
          g.fillStyle = 'rgba(255,255,255,.35)';
          const ch = fx > 0 ? '»' : fx < 0 ? '«' : fy > 0 ? '▼' : '▲';
          for (let px = x + 30; px < x + w; px += 70) for (let py = y + 26; py < y + h; py += 50) g.fillText(ch, px, py);
        }
      });
      g.fillStyle = L.theme.wall; g.strokeStyle = '#ffffff44';
      L.walls.forEach(([x, y, w, h]) => { g.fillRect(x, y, w, h); g.strokeRect(x, y, w, h); });
      g.fillStyle = L.theme.hazard; g.globalAlpha = 0.65 + 0.25 * Math.sin(S.t * 5);
      L.hazards.forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
      L.movers.forEach((m) => { const [x, y, w, h] = mv(m, S.t); g.beginPath(); g.roundRect(x, y, w, h, 14); g.fill(); });
      g.globalAlpha = 1;
      L.wells.forEach(([x, y, r]) => {
        const gr = g.createRadialGradient(x, y, 4, x, y, r); gr.addColorStop(0, 'rgba(20,0,0,.95)'); gr.addColorStop(1, 'rgba(120,40,20,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      });
      L.zones.forEach(([ty, x, y, w, h]) => { if (ty === 'dark') { g.fillStyle = 'rgba(0,0,15,.95)'; g.fillRect(x, y, w, h); } });
      if (R.fog) {
        const rr = S.pulse > 0 ? R.fog.r + (R.fog.pr - R.fog.r) * Math.min(1, S.pulse / R.fog.pt) : R.fog.r;
        const gr = g.createRadialGradient(S.x, S.y, rr * 0.55, S.x, S.y, rr);
        gr.addColorStop(0, 'rgba(25,12,0,0)'); gr.addColorStop(1, 'rgba(25,12,0,.97)');
        g.fillStyle = gr; g.fillRect(0, 0, L.w, L.h);
      }
      if (R.gust && S.gustA > 0.02) {
        g.fillStyle = `rgba(${R.gust.color},${0.45 * S.gustA})`; g.fillRect(0, 0, L.w, L.h);
        g.strokeStyle = `rgba(255,255,255,${0.4 * S.gustA})`;
        for (let i = 0; i < 24; i++) { const yy = (i * 53 + S.t * 900) % L.h; g.beginPath(); g.moveTo((i * 97) % L.w, yy); g.lineTo(((i * 97) % L.w) + 60, yy); g.stroke(); }
      }
      // spaceship (goal) drawn above fog so it is always visible
      g.save(); g.translate(L.goal[0], L.goal[1] + Math.sin(S.t * 3) * 3);
      g.strokeStyle = `rgba(255,210,74,${0.5 + 0.4 * Math.sin(S.t * 4)})`; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.stroke();
      g.fillStyle = '#c9d1dc'; g.fillRect(-26, 8, 10, 22); g.fillRect(16, 8, 10, 22);
      g.fillStyle = '#eef2f7'; g.beginPath(); g.ellipse(0, 0, 15, 30, 0, 0, 7); g.fill();
      g.fillStyle = '#e0552b'; g.beginPath(); g.moveTo(-14, -12); g.quadraticCurveTo(0, -48, 14, -12); g.fill();
      g.fillStyle = '#2b6cb0'; g.beginPath(); g.arc(0, -2, 7, 0, 7); g.fill(); g.restore();
      // player
      g.save(); g.translate(S.x, S.y + Math.sin(S.t * 6) * 1.5);
      if (R.tilt) g.rotate(-S.ang);
      if (S.shield) { g.strokeStyle = '#7be7ff'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.stroke(); }
      g.imageSmoothingEnabled = false; g.drawImage(spriteRef.current, -SZ / 2, -SZ / 2, SZ, SZ);
      g.restore(); g.restore();
      // HUD
      g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = 'bold 15px monospace';
      g.fillText(`LV${L.id} ${PLANETS[L.id - 1].name}   deaths: ${S.deaths}`, 12, 22);
      if (R.heat) bar(12, 32, S.heat, S.heat > 70 ? '#ff3a2a' : '#ffa42a', 'HEAT');
      if (R.shield) bar(12, 32, S.energy, '#4ac8ff', 'SHIELD');
      if (R.fog) bar(12, 32, 100 - clamp(S.cd / R.fog.cd, 0, 1) * 100, '#9bff3a', 'PULSE (SPACE)');
      g.textAlign = 'center'; g.font = 'bold 20px monospace';
      if (S.warn) { g.fillStyle = '#ffd24a'; g.fillText('⚠ CONTROLS FLIPPING SOON', L.w / 2, 30); }
      if (S.rev) { g.fillStyle = '#ff6a6a'; g.fillText('CONTROLS REVERSED', L.w / 2, 56); }
      if (S.msgT > 0) { g.fillStyle = '#ff6a6a'; g.font = 'bold 28px monospace'; g.fillText(S.msg, L.w / 2, L.h / 2); }
    };

    const kd = (e) => {
      const k = e.key.toLowerCase();
      if (k === 'escape') { cb.current.onExit(); return; }
      keys.add(k); if (k.startsWith('arrow') || k === ' ') e.preventDefault();
    };
    const ku = (e) => keys.delete(e.key.toLowerCase());
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    let raf, last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      if (!pausedRef.current && !S.won) step(dt);
      draw(); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  }, [level]);

  return (
    <div className="stage">
      <button className="btn back" onClick={onExit}>⬅ Map (Esc)</button>
      <div className="rotate-note">📱 Rotate your phone to landscape for a bigger view</div>
      <canvas ref={cvs} className="stage-canvas" />
      <div className="hint">{LEVELS[level].hint} · Move: Arrows / WASD</div>
      <TouchControls pad={pad} action={!!(LEVELS[level].rules.fog || LEVELS[level].rules.shield)} />
    </div>
  );
}
