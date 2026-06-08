import {
  CANVAS_W, CANVAS_H,
  BOWL_RIM_Y_RATIO, BOWL_WATER_Y_RATIO,
  BOWL_LEFT_X_RATIO, BOWL_RIGHT_X_RATIO,
  BOWL_CURVE_PX,
} from '../config.js';

// Returns the bowl geometry object used by physics, rendering, and level loading.
// Call once at startup (and on resize if you ever support that).
export function createBowlGeometry(w = CANVAS_W, h = CANVAS_H) {
  const rimY       = h * BOWL_RIM_Y_RATIO;
  const waterY     = h * BOWL_WATER_Y_RATIO;
  const leftWallX  = w * BOWL_LEFT_X_RATIO;
  const rightWallX = w * BOWL_RIGHT_X_RATIO;
  const bowlHeight = waterY - rimY;

  // The inner walls curve slightly inward toward mid-bowl then back out.
  // sin(t*PI) peaks at t=0.5 (mid-bowl) creating a natural porcelain curve.
  function innerWidthAtY(y) {
    const t = Math.max(0, Math.min(1, (y - rimY) / bowlHeight));
    const curve = BOWL_CURVE_PX * Math.sin(t * Math.PI);
    return {
      left:  leftWallX  + curve,
      right: rightWallX - curve,
    };
  }

  return {
    rimY,
    waterY,
    leftWallX,
    rightWallX,
    bowlHeight,
    innerWidthAtY,
    // Stream always originates from the top-center of the bowl rim
    streamSourceX: w * 0.5,
    streamSourceY: rimY - 8,
  };
}
