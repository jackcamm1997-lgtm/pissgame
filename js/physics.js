import {
  SOAK_RATE, GRAVITY, WATER_BOUNCE,
  ANGULAR_DAMPING, LINEAR_DAMPING, SETTLE_VELOCITY,
} from './config.js';

// Marks which attached papers the stream arc is hitting this frame.
export function checkCollision(stream, papers) {
  papers.forEach(p => { p.hitThisFrame = false; });

  if (!stream.active || stream.arcPoints.length === 0) return;

  stream.collisionPoint = null;

  for (const pt of stream.arcPoints) {
    for (const paper of papers) {
      if (paper.state !== 'attached') continue;
      if (pointInPaper(pt, paper)) {
        paper.hitThisFrame    = true;
        stream.collisionPoint = pt;
        return; // stream terminates at the first paper it hits
      }
    }
  }
}

function pointInPaper(pt, p) {
  return pt.x >= p.x && pt.x <= p.x + p.width
      && pt.y >= p.y && pt.y <= p.y + p.height;
}

// Increases saturation on papers that were hit this frame.
export function applySaturation(dt, papers) {
  const dtSec = dt / 1000;
  for (const paper of papers) {
    if (paper.state === 'attached' && paper.hitThisFrame) {
      paper.saturation = Math.min(
        paper.saturationNeeded,
        paper.saturation + SOAK_RATE * dtSec,
      );
    }
  }
}

// Flips fully-saturated papers to 'falling' state.
export function checkThresholds(papers) {
  for (const paper of papers) {
    if (paper.state !== 'attached') continue;
    if (paper.saturation < paper.saturationNeeded) continue;

    paper.state = 'falling';
    // Small nudge away from the wall, plus a tiny random spin
    const sign = paper.side === 'left' ? 1 : -1;
    paper.vx              =  sign * (55 + (paper.id % 3) * 15);
    paper.vy              =  25 + (paper.id % 4) * 12;
    paper.angularVelocity = (paper.side === 'left' ? 0.04 : -0.04) + (paper.id % 5 - 2) * 0.008;
  }
}

// Advances falling papers under gravity; settles them at the water surface.
export function stepFalling(dt, papers, bowl) {
  const dtSec = dt / 1000;

  for (const paper of papers) {
    if (paper.state !== 'falling') continue;

    paper.vy += GRAVITY * dtSec;
    paper.x  += paper.vx * dtSec;
    paper.y  += paper.vy * dtSec;

    paper.angle           += paper.angularVelocity;
    paper.angularVelocity *= ANGULAR_DAMPING;
    paper.vx              *= LINEAR_DAMPING;

    // Soft constraint: keep paper inside the bowl walls
    const walls = bowl.innerWidthAtY(paper.y + paper.height / 2);
    paper.x = Math.max(walls.left + 1, Math.min(walls.right - paper.width - 1, paper.x));

    // Hit water surface
    if (paper.y + paper.height >= bowl.waterY) {
      paper.y   = bowl.waterY - paper.height;
      paper.vy *= -WATER_BOUNCE;
      paper.vx *= 0.65;

      if (Math.abs(paper.vy) < SETTLE_VELOCITY && Math.abs(paper.vx) < SETTLE_VELOCITY) {
        paper.state           = 'settled';
        paper.vx              = 0;
        paper.vy              = 0;
        paper.angularVelocity = 0;
        paper.angle          *= 0.08; // flatten to almost horizontal
      }
    }
  }
}
