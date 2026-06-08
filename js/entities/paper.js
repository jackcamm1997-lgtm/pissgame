import { SKIDMARK_EXTRA } from '../config.js';

export class Paper {
  constructor({ id, x, y, width, height, side, skidmarks = 0 }) {
    this.id     = id;
    this.x      = x;
    this.y      = y;
    this.width  = width;
    this.height = height;
    this.side   = side; // 'left' | 'right'

    this.saturation     = 0;
    this.skidmarks      = skidmarks;
    this.saturationNeeded = 1.0 + skidmarks * SKIDMARK_EXTRA;
    this.skidmarkRects  = buildSkidmarkRects(skidmarks, width, height);

    // Physics state
    this.state           = 'attached'; // 'attached' | 'falling' | 'settled'
    this.vx              = 0;
    this.vy              = 0;
    this.angle           = 0;
    this.angularVelocity = 0;

    this.hitThisFrame = false; // set by physics.js each update tick
  }
}

function buildSkidmarkRects(count, w, h) {
  const rects = [];
  // Use a seeded approach for deterministic placement
  for (let i = 0; i < count; i++) {
    const fx = 0.15 + (i * 0.37 % 0.55);
    const fy = 0.1  + (i * 0.61 % 0.6);
    rects.push({
      x: w * fx,
      y: h * fy,
      w: w * (0.35 + (i * 0.23 % 0.25)),
      h: h * (0.5  + (i * 0.19 % 0.35)),
    });
  }
  return rects;
}
