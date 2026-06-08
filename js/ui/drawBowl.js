import { CANVAS_W, CANVAS_H } from '../config.js';

// Draws the complete toilet: bathroom background, tank, seat, bowl, and water.
export function drawBowl(ctx, bowl) {
  drawBackground(ctx);
  drawTank(ctx, bowl);
  drawBowlBody(ctx, bowl);
  drawWater(ctx, bowl);
  drawSeat(ctx, bowl);
}

function drawBackground(ctx) {
  // Pale blue-grey bathroom wall
  ctx.fillStyle = '#cdd8de';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Subtle tile grid
  ctx.strokeStyle = 'rgba(185,200,208,0.6)';
  ctx.lineWidth   = 0.8;
  const tile = 50;
  for (let x = 0; x < CANVAS_W; x += tile) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CANVAS_H); ctx.stroke();
  }
  for (let y = 0; y < CANVAS_H; y += tile) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CANVAS_W, y); ctx.stroke();
  }
}

function drawTank(ctx, bowl) {
  const cx    = (bowl.leftWallX + bowl.rightWallX) / 2;
  const bw    = bowl.rightWallX - bowl.leftWallX;
  const tw    = bw * 0.52;
  const tx    = cx - tw / 2;
  const ty    = 8;
  const th    = bowl.rimY - 22;

  // Tank body
  ctx.fillStyle   = '#ece9e4';
  roundRect(ctx, tx, ty, tw, th, 8);
  ctx.fill();
  ctx.strokeStyle = '#ccc8c2';
  ctx.lineWidth   = 2;
  ctx.stroke();

  // Tank lid
  ctx.fillStyle   = '#f2eeea';
  roundRect(ctx, tx - 4, ty - 4, tw + 8, 14, 4);
  ctx.fill();
  ctx.strokeStyle = '#ccc8c2';
  ctx.stroke();

  // Flush button
  ctx.fillStyle = '#d8d4ce';
  ctx.beginPath();
  ctx.ellipse(cx, ty + 9, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBowlBody(ctx, bowl) {
  const { rimY, waterY, leftWallX, rightWallX } = bowl;
  const wl = bowl.innerWidthAtY(waterY);

  // Outer bowl shell (porcelain sides)
  ctx.fillStyle = '#e8e5e0';
  ctx.beginPath();
  ctx.moveTo(leftWallX  - 14, rimY);
  ctx.lineTo(wl.left    -  6, waterY);
  ctx.lineTo(wl.right   +  6, waterY);
  ctx.lineTo(rightWallX + 14, rimY);
  ctx.closePath();
  ctx.fill();

  // Inner bowl (lighter — reflects light coming from above)
  const grad = ctx.createLinearGradient(leftWallX, rimY, rightWallX, rimY);
  grad.addColorStop(0,    '#e0ddd8');
  grad.addColorStop(0.25, '#f8f6f3');
  grad.addColorStop(0.75, '#f8f6f3');
  grad.addColorStop(1,    '#e0ddd8');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(leftWallX,  rimY);
  ctx.lineTo(wl.left,    waterY);
  ctx.lineTo(wl.right,   waterY);
  ctx.lineTo(rightWallX, rimY);
  ctx.closePath();
  ctx.fill();

  // Wall outlines
  ctx.strokeStyle = '#c4c0ba';
  ctx.lineWidth   = 2;
  ctx.beginPath();
  ctx.moveTo(leftWallX  - 14, rimY);
  ctx.lineTo(wl.left    -  6, waterY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(rightWallX + 14, rimY);
  ctx.lineTo(wl.right   +  6, waterY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(wl.left - 6, waterY);
  ctx.lineTo(wl.right + 6, waterY);
  ctx.stroke();
}

function drawWater(ctx, bowl) {
  const wl  = bowl.innerWidthAtY(bowl.waterY);
  const x0  = wl.left  - 6;
  const x1  = wl.right + 6;
  const y0  = bowl.waterY;
  const y1  = bowl.waterY + 60;

  // Water body
  ctx.fillStyle = 'rgba(90, 170, 210, 0.65)';
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);

  // Water surface (brighter strip)
  ctx.fillStyle = 'rgba(150, 210, 235, 0.85)';
  ctx.fillRect(x0, y0, x1 - x0, 5);

  // Gentle ripple lines
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth   = 1.5;
  const cx = (x0 + x1) / 2;
  for (let i = 0; i < 3; i++) {
    const wy  = y0 + 16 + i * 14;
    const hw  = (x1 - x0) * (0.18 + i * 0.07);
    ctx.beginPath();
    ctx.moveTo(cx - hw, wy);
    ctx.lineTo(cx + hw * 0.8, wy);
    ctx.stroke();
  }
}

function drawSeat(ctx, bowl) {
  const cx  = (bowl.leftWallX + bowl.rightWallX) / 2;
  const rx  = (bowl.rightWallX - bowl.leftWallX) / 2 + 12;

  // Outer seat ring
  ctx.fillStyle   = '#ece9e4';
  ctx.beginPath();
  ctx.ellipse(cx, bowl.rimY, rx, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c8c4be';
  ctx.lineWidth   = 2.5;
  ctx.stroke();

  // Inner seat opening (darker, gives depth)
  ctx.fillStyle = '#d8d4ce';
  ctx.beginPath();
  ctx.ellipse(cx, bowl.rimY, rx - 10, 10, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Helper — draws a rounded rectangle path (no fill/stroke — caller does that)
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y,     x + w, y + r,     r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x,     y + h, x,     y + h - r, r);
  ctx.lineTo(x,     y + r);
  ctx.arcTo(x,     y,     x + r, y,         r);
  ctx.closePath();
}
