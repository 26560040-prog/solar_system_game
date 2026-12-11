import AstronautSprite from './astronautsprite.jsx';
import { SKINS, PLANETS, MATRICES } from '../data/planetsandskins.js';

export default function SkinLockerSidebar({ owned, equipped, onEquip }) {
  return (
    <aside className="side">
      <h3>SKINS</h3>
      {SKINS.map((s) => {
        const has = owned.includes(s.id);
        return (
          <button key={s.id} className={`tile ${equipped === s.id ? 'on' : ''}`} disabled={!has}
            title={has ? `${s.name} — ${s.desc}` : `Locked — clear ${PLANETS[s.id - 2].name} to unlock`}
            onClick={() => onEquip(s.id)}>
            <AstronautSprite matrix={MATRICES[s.id - 1]} scale={1.5} />
            {!has && <span className="lock">🔒</span>}
            <small>{s.name}</small>
          </button>
        );
      })}
    </aside>
  );
}
