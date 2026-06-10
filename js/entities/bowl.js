import { CANVAS_W, CANVAS_H } from '../config.js';

export function createBowlGeometry(w = CANVAS_W, h = CANVAS_H) {
  const cx = w * 0.500;
  const cy = h * 0.486;

  // Outer porcelain body (rendering only)
  const outerRx = w * 0.450;
  const outerRy = h * 0.408;

  // Inner water / playable area
  const waterRx = w * 0.338;
  const waterRy = h * 0.307;

  // Drain hole (rendering only)
  const drainRx = w * 0.040;
  const drainRy = h * 0.031;

  // Rectangular bounds kept for physics / levelLoader compat
  const rimY       = cy - waterRy;   // top of bowl interior
  const waterY     = cy;             // centre — settle target for falling papers
  const innerBottom = cy + waterRy;  // bottom of bowl interior
  const leftWallX  = cx - waterRx;
  const rightWallX = cx + waterRx;
  const bowlHeight = waterRy;        // wallPosition 0→rimY, 1→waterY(centre)

  function innerWidthAtY(y) {
    const dy    = y - cy;
    const ratio = dy / waterRy;
    if (Math.abs(ratio) >= 1) return { left: cx, right: cx };
    const xExtent = waterRx * Math.sqrt(1 - ratio * ratio);
    return { left: cx - xExtent, right: cx + xExtent };
  }

  return {
    cx, cy,
    outerRx, outerRy,
    waterRx, waterRy,
    drainRx, drainRy,
    rimY, waterY, innerBottom,
    leftWallX, rightWallX,
    bowlHeight,
    innerWidthAtY,
    streamSourceX: cx,
    streamSourceY: rimY - 10,
  };
}
