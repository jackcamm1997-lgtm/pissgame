import { STREAM_WIDTH } from '../config.js';

export function drawStream(ctx, stream) {
  const pts = stream.arcPoints;
  if (!pts || pts.length < 2) return;

  const n    = pts.length;
  const last = pts[n - 1];

  ctx.save();
  ctx.lineCap  = 'round';
  ctx.lineJoin = 'round';

  // Outer soft glow
  const glowGrad = ctx.createLinearGradient(pts[0].x, pts[0].y, last.x, last.y);
  glowGrad.addColorStop(0,   'rgba(255,220,40,0.28)');
  glowGrad.addColorStop(0.5, 'rgba(255,195,15,0.16)');
  glowGrad.addColorStop(1,   'rgba(255,175,0,0.04)');
  ctx.lineWidth   = STREAM_WIDTH * 4.5;
  ctx.strokeStyle = glowGrad;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  // Main stream body — gradient fades toward end
  const bodyGrad = ctx.createLinearGradient(pts[0].x, pts[0].y, last.x, last.y);
  bodyGrad.addColorStop(0,    'rgba(255,228,48,0.96)');
  bodyGrad.addColorStop(0.40, 'rgba(245,198,22,0.88)');
  bodyGrad.addColorStop(0.72, 'rgba(220,172,12,0.62)');
  bodyGrad.addColorStop(1,    'rgba(195,148,8,0.22)');
  ctx.lineWidth   = STREAM_WIDTH * 2.1;
  ctx.strokeStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  // Bright specular core
  ctx.lineWidth   = STREAM_WIDTH * 0.65;
  ctx.strokeStyle = 'rgba(255,255,205,0.52)';
  ctx.beginPath();
  ctx.moveTo(pts[0].x - 1.5, pts[0].y);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i].x - 1.5, pts[i].y);
  ctx.stroke();

  // Impact splash
  if (stream.collisionPoint) {
    const { x, y } = stream.collisionPoint;
    const splashGrad = ctx.createRadialGradient(x, y, 0, x, y, STREAM_WIDTH * 4);
    splashGrad.addColorStop(0,   'rgba(255,242,80,0.80)');
    splashGrad.addColorStop(0.45, 'rgba(255,215,30,0.38)');
    splashGrad.addColorStop(1,   'rgba(255,190,0,0)');
    ctx.fillStyle = splashGrad;
    ctx.beginPath();
    ctx.arc(x, y, STREAM_WIDTH * 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,232,50,0.92)';
    ctx.beginPath();
    ctx.arc(x, y, STREAM_WIDTH * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
