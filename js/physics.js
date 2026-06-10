import {
  SOAK_RATE, GRAVITY,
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
        return; // stream terminates at first hit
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

// Flips fully-saturated papers to 'falling'.
export function checkThresholds(papers, bowl) {
  for (const paper of papers) {
    if (paper.state !== 'attached') continue;
    if (paper.saturation < paper.saturationNeeded) continue;

    paper.state = 'falling';
    // Kick toward the bowl centre
    const sign            = paper.side === 'left' ? 1 : -1;
    paper.vx              = sign * (55 + (paper.id % 3) * 15);
    paper.vy              = 25 + (paper.id % 4) * 12;
    paper.angularVelocity = (paper.side === 'left' ? 0.04 : -0.04) + (paper.id % 5 - 2) * 0.008;
  }
}

// Advances falling papers toward the bowl centre (top-down drain gravity).
export function stepFalling(dt, papers, bowl) {
  const dtSec = dt / 1000;

  for (const paper of papers) {
    if (paper.state !== 'falling') continue;

    const paperCX = paper.x + paper.width  / 2;
    const paperCY = paper.y + paper.height / 2;
    const toCX    = bowl.cx - paperCX;
    const toCY    = bowl.cy - paperCY;
    const dist    = Math.sqrt(toCX * toCX + toCY * toCY) || 1;

    // Centripetal pull toward drain
    const gravAccel = GRAVITY * 0.52;
    paper.vx += gravAccel * (toCX / dist) * dtSec;
    paper.vy += gravAccel * (toCY / dist) * dtSec;

    paper.x += paper.vx * dtSec;
    paper.y += paper.vy * dtSec;

    paper.angle           += paper.angularVelocity;
    paper.angularVelocity *= ANGULAR_DAMPING;
    paper.vx              *= LINEAR_DAMPING;
    paper.vy              *= LINEAR_DAMPING;

    // Clamp inside the oval bowl walls
    const walls = bowl.innerWidthAtY(paper.y + paper.height / 2);
    paper.x = Math.max(walls.left + 1, Math.min(walls.right - paper.width - 1, paper.x));

    // Recompute distance after position update for settle check
    const newCX   = paper.x + paper.width  / 2;
    const newCY   = paper.y + paper.height / 2;
    const newDist = Math.sqrt((bowl.cx - newCX) ** 2 + (bowl.cy - newCY) ** 2);

    // Extra drag near the drain
    if (newDist < 45) {
      paper.vx *= 0.86;
      paper.vy *= 0.86;
    }

    const speed = Math.sqrt(paper.vx ** 2 + paper.vy ** 2);
    if (newDist < 24 && speed < SETTLE_VELOCITY) {
      paper.state           = 'settled';
      // Spread settled papers slightly so they don't all stack on the drain
      paper.x               = bowl.cx - paper.width  / 2 + (paper.id % 3 - 1) * 13;
      paper.y               = bowl.cy - paper.height / 2 + Math.floor(paper.id / 3) * 10;
      paper.vx              = 0;
      paper.vy              = 0;
      paper.angularVelocity = 0;
      paper.angle          *= 0.08;
    }
  }
}
