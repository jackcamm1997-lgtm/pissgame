import { ARC_POINTS, STREAM_GRAVITY_SCALE } from '../config.js';

export class Stream {
  constructor(sourceX, sourceY) {
    this.active    = false;
    this.sourceX   = sourceX;
    this.sourceY   = sourceY;
    this.targetX   = sourceX;
    this.targetY   = sourceY;
    this.arcPoints = [];
    this.collisionPoint = null;
  }

  recompute() {
    const { sourceX, sourceY, targetX, targetY } = this;
    const dx   = targetX - sourceX;
    const dy   = targetY - sourceY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Gravity droop: extra Y added to the midpoint of the arc.
    // Capped so very long arcs don't droop excessively.
    const gravityOffset = Math.min(160, STREAM_GRAVITY_SCALE * dist * dist);

    const now    = Date.now();
    const points = [];

    for (let i = 0; i <= ARC_POINTS; i++) {
      const t = i / ARC_POINTS;
      // Tiny animated wobble adds life to the stream
      const wobble = Math.sin(now * 0.018 + t * 9) * 1.8;
      points.push({
        x: sourceX + dx * t + wobble,
        y: sourceY + dy * t + gravityOffset * t * (1 - t),
      });
    }

    this.arcPoints = points;
  }
}
