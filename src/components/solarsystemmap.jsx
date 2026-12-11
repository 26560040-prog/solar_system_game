import { useEffect, useRef, useState } from 'react';
import { PLANETS } from '../data/planetsandskins.js';
import { getPlanetMedia, getApod } from '../services/gameapiservice.js';

export default function SolarSystemMap({ cleared, isUnlocked, onSelect }) {
  const box = useRef(null), drag = useRef(null);
  const [hov, setHov] = useState(null), [media, setMedia] = useState({}), [apod, setApod] = useState(null);
  const nextId = (PLANETS.find((p) => !cleared.includes(p.id)) || {}).id;
  useEffect(() => { getApod().then(setApod); }, []);

  const down = (e) => { drag.current = { x: e.clientX, sl: box.current.scrollLeft, moved: false }; };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    if (Math.abs(e.clientX - d.x) > 5) d.moved = true;
    box.current.scrollLeft = d.sl - (e.clientX - d.x);
  };
  const up = () => setTimeout(() => { drag.current = null; }, 0);
  const enter = (p, e) => {
    setHov({ p, x: e.clientX, y: e.clientY });
    if (!(p.key in media)) getPlanetMedia(p.name).then((m) => setMedia((s) => ({ ...s, [p.key]: m })));
  };

  return (
    <div className="map" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
      <div className="map-in">
        <div className="orbit" /><div className="sun" />
        {PLANETS.map((p) => {
          const open = isUnlocked(p.id);
          return (
            <div key={p.id}>
              <div className={`node ${open ? '' : 'locked'} ${p.id === nextId ? 'next' : ''}`}
                style={{ left: p.mapX, width: p.size, height: p.size, background: `radial-gradient(circle at 35% 30%, #fff8, ${p.color} 45%, #000a)` }}
                onMouseEnter={(e) => enter(p, e)} onMouseMove={(e) => setHov((h) => h && { ...h, x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setHov(null)}
                onClick={() => open && !(drag.current && drag.current.moved) && onSelect(p.id)}>
                {p.ring && <div className="ring" />}
                {!open ? '🔒' : cleared.includes(p.id) ? '✓' : ''}
              </div>
              <div className="label" style={{ left: p.mapX, '--m': `${p.size / 2}px` }}>LV{p.id} · {p.name}</div>
            </div>
          );
        })}
      </div>
      {hov && (
        <div className="tip" style={{ left: Math.min(hov.x + 18, window.innerWidth - 340), top: Math.min(hov.y + 18, window.innerHeight - 330) }}>
          {media[hov.p.key] && <img src={media[hov.p.key].img} alt={hov.p.name} />}
          <h4>LV{hov.p.id} · {hov.p.name} {isUnlocked(hov.p.id) ? '' : '🔒 Locked'}</h4>
          <div>{hov.p.intro}</div>
          <div style={{ marginTop: 6 }}><em>Mission:</em> {hov.p.mission}</div>
        </div>
      )}
      <div className="maphelp" style={{ position: 'fixed' }}>
        ◀ Drag to explore all {PLANETS.length} levels ▶ · Hover = briefing · Click an unlocked planet to play
        {apod && apod.title && <div>NASA APOD: {apod.title}</div>}
      </div>
    </div>
  );
}
