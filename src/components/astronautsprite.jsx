import { useEffect, useRef } from 'react';

// Renders a 32x32 color matrix to an offscreen canvas (reused by the game stage).
export function makeSpriteCanvas(matrix) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  matrix.forEach((row, y) => row.forEach((col, x) => { if (col) { g.fillStyle = col; g.fillRect(x, y, 1, 1); } }));
  return c;
}

export default function AstronautSprite({ matrix, scale = 2 }) {
  const ref = useRef(null);
  useEffect(() => {
    const g = ref.current.getContext('2d');
    g.clearRect(0, 0, 32, 32);
    g.drawImage(makeSpriteCanvas(matrix), 0, 0);
  }, [matrix]);
  return <canvas ref={ref} width={32} height={32} style={{ width: 32 * scale, height: 32 * scale, imageRendering: 'pixelated' }} />;
}
