export default function TopHudControls({ bgmOn, bgmVol, sfxVol, onChange, onReset }) {
  return (
    <div className="hud">
      <button className="btn" onClick={() => onChange({ bgmOn: !bgmOn })}>{bgmOn ? '🎵 BGM on' : '🔇 BGM off'}</button>
      <label>BGM <input type="range" min="0" max="1" step="0.05" value={bgmVol} onChange={(e) => onChange({ bgmVol: +e.target.value })} /></label>
      <label>SFX <input type="range" min="0" max="1" step="0.05" value={sfxVol} onChange={(e) => onChange({ sfxVol: +e.target.value })} /></label>
      <button className="btn" onClick={() => window.confirm('Reset all progress?') && onReset()}>↺ Reset</button>
    </div>
  );
}
