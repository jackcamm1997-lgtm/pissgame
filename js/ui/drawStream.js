import { STREAM_WIDTH } from '../config.js';

// Draws the urine stream as a smooth semi-transparent arc.
export function drawStream(ctx, stream) {
  const pts = stream.arcPoints;
  if (!pts || pts.length < 2) return;

  const last = pts[pts.length - 1];

  ctx.save();
  ctx.lineCap  = 'round';
  ctx.lineJoin = 'round';

  // Main stream path — gradient from source (bright) to endpoint (fade out)
  const grad = ctx.createLinearGradient(pts[0].x, pts[0].y, last.x, last.y);
  grad.addColorStop(0,    'rgba(255,220,40,0.95)');
  grad.addColorStop(0.55, 'rgba(255,200,30,0.80)');
  grad.addColorStop(1,    'rgba(255,185,20,0.35)');

  ctx.lineWidth   = STREAM_WIDTH * 2;
  ctx.strokeStyle = grad;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  // Bright highlight along the stream edge
  ctx.lineWidth   = STREAM_WIDTH * 0.55;
  ctx.strokeStyle = 'rgba(255,255,180,0.5)';
  ctx.beginPath();
  ctx.moveTo(pts[0].x - 1.5, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x - 1.5, pts[i].y);
  ctx.stroke();

  // Small splash droplet where the stream terminates
  if (stream.collisionPoint) {
    const { x, y } = stream.collisionPoint;
    ctx.fillStyle = 'rgba(255,220,40,0.7)';
    ctx.beginPath();
    ctx.arc(x, y, STREAM_WIDTH * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
