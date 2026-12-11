// On-screen D-pad (+ optional action button) for touch devices.
// Writes the same key names the keyboard uses, so the game engine needs no other change.
function PadButton({ pad, k, label, cls }) {
  const set = (on) => (e) => {
    e.preventDefault();
    if (on && e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId);
    if (on) pad.current.add(k); else pad.current.delete(k);
  };
  return (
    <button className={`pbtn ${cls}`} onPointerDown={set(true)} onPointerUp={set(false)}
      onPointerCancel={set(false)} onLostPointerCapture={set(false)} onContextMenu={(e) => e.preventDefault()}>
      {label}
    </button>
  );
}

export default function TouchControls({ pad, action }) {
  return (
    <div className="pad">
      <div className="dpad">
        <PadButton pad={pad} k="arrowup" label="▲" cls="u" />
        <PadButton pad={pad} k="arrowleft" label="◀" cls="l" />
        <PadButton pad={pad} k="arrowright" label="▶" cls="r" />
        <PadButton pad={pad} k="arrowdown" label="▼" cls="d" />
      </div>
      {action && <PadButton pad={pad} k=" " label="SPACE" cls="act" />}
    </div>
  );
}
