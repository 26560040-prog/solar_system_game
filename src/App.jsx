import { useEffect, useState } from 'react';
import SolarSystemMap from './components/solarsystemmap.jsx';
import PlanetStageView from './components/planetstageview.jsx';
import SkinLockerSidebar from './components/skinlockersidebar.jsx';
import TopHudControls from './components/tophudcontrols.jsx';
import AstronautSprite from './components/astronautsprite.jsx';
import { PLANETS, SKINS, MATRICES } from './data/planetsandskins.js';
import { loadGame, saveGame, resetGame } from './services/gameapiservice.js';
import { SoundEngine } from './utils/soundengine.js';

const DEFAULT = { cleared: [], owned: [1], equipped: 1, bgmOn: true, bgmVol: 0.35, sfxVol: 0.6 };

export default function App() {
  const [game, setGame] = useState(DEFAULT), [ready, setReady] = useState(false);
  const [stage, setStage] = useState(null), [modal, setModal] = useState(null), [touched, setTouched] = useState(false);
  const patch = (p) => setGame((g) => ({ ...g, ...p }));
  const isUnlocked = (id) => id === 1 || game.cleared.includes(id - 1);

  useEffect(() => { loadGame().then((g) => { setGame({ ...DEFAULT, ...g }); setReady(true); }); }, []);
  useEffect(() => { if (ready) saveGame(game); }, [game, ready]);
  useEffect(() => { SoundEngine.setBgmVolume(game.bgmVol); SoundEngine.setSfxVolume(game.sfxVol); }, [game.bgmVol, game.sfxVol]);
  useEffect(() => { if (touched) (game.bgmOn ? SoundEngine.startBgm() : SoundEngine.stopBgm()); }, [touched, game.bgmOn]);
  useEffect(() => {
    const first = () => { SoundEngine.init(); setTouched(true); };
    const click = (e) => { if (e.target.closest && e.target.closest('button:not(.pbtn)')) SoundEngine.sfx('click'); };
    window.addEventListener('pointerdown', first, { once: true }); window.addEventListener('keydown', first, { once: true });
    document.addEventListener('pointerdown', click);
    return () => document.removeEventListener('pointerdown', click);
  }, []);

  const handleWin = (id) => {
    const next = id + 1, isNew = next <= PLANETS.length && !game.owned.includes(next);
    setGame((g) => ({ ...g, cleared: [...new Set([...g.cleared, id])], owned: isNew ? [...g.owned, next] : g.owned }));
    setModal({ phase: 'clear', id, rewardId: isNew ? next : null });
  };
  const closeModal = () => { setModal(null); setStage(null); };

  useEffect(() => {
    if (!modal) return;
    const f = (e) => {
      if (e.key !== 'Enter' || modal.phase !== 'clear') return;
      if (modal.rewardId) { SoundEngine.sfx('unlock'); setModal({ ...modal, phase: 'reward' }); } else closeModal();
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [modal]);

  const reward = modal && modal.rewardId ? SKINS[modal.rewardId - 1] : null;
  return (
    <div className="app">
      <SkinLockerSidebar owned={game.owned} equipped={game.equipped} onEquip={(id) => patch({ equipped: id })} />
      <main>
        <TopHudControls bgmOn={game.bgmOn} bgmVol={game.bgmVol} sfxVol={game.sfxVol} onChange={patch}
          onReset={() => { resetGame(); setGame(DEFAULT); setStage(null); }} />
        {stage
          ? <PlanetStageView key={stage} level={stage} skinId={game.equipped} paused={!!modal} onWin={() => handleWin(stage)} onExit={() => setStage(null)} />
          : <SolarSystemMap cleared={game.cleared} isUnlocked={isUnlocked} onSelect={setStage} />}
      </main>
      {modal && (
        <div className="modal"><div className="card">
          {modal.phase === 'clear' ? (
            <>
              <h2>🚀 {PLANETS[modal.id - 1].name} cleared!</h2>
              <p>{modal.id === PLANETS.length ? 'You conquered the whole solar system!' : `Next stop: ${PLANETS[modal.id].name}`}</p>
              <button className="btn big" onClick={() => (modal.rewardId ? setModal({ ...modal, phase: 'reward' }) : closeModal())}>Press ENTER to continue</button>
            </>
          ) : (
            <>
              <h2>🎁 New skin unlocked!</h2>
              <AstronautSprite matrix={MATRICES[reward.id - 1]} scale={5} />
              <p><b>{reward.name}</b><br />{reward.desc}</p>
              <button className="btn big" onClick={() => { patch({ equipped: reward.id }); closeModal(); }}>Equip now</button>
              <button className="btn big" onClick={closeModal}>Skip</button>
            </>
          )}
        </div></div>
      )}
    </div>
  );
}
