import { CANVAS_W, CANVAS_H } from '../config.js';

export function drawBowl(ctx, bowl) {
  drawBackground(ctx);
  drawToiletBody(ctx, bowl);
  drawSeat(ctx, bowl);
  drawBowlDepth(ctx, bowl);
  drawWater(ctx, bowl);
  drawDrain(ctx, bowl);
}

// ---- background ----

function drawBackground(ctx) {
  // Warm stone tile floor
  ctx.fillStyle = '#c2b5a4';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Grout lines
  ctx.strokeStyle = 'rgba(90,74,58,0.38)';
  ctx.lineWidth = 1.5;
  const tw = 52, th = 52;
  for (let x = 0; x <= CANVAS_W; x += tw) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CANVAS_H); ctx.stroke();
  }
  for (let y = 0; y <= CANVAS_H; y += th) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CANVAS_W, y); ctx.stroke();
  }

  // Tile sheen strip (top of each tile)
  ctx.fillStyle = 'rgba(255,248,235,0.07)';
  for (let x = 0; x < CANVAS_W; x += tw) {
    for (let y = 0; y < CANVAS_H; y += th) {
      ctx.fillRect(x + 2, y + 2, tw - 4, Math.round(th * 0.28));
    }
  }
}

// ---- outer porcelain body ----

function drawToiletBody(ctx, bowl) {
  const { cx, cy, outerRx, outerRy } = bowl;

  ctx.save();
  ctx.shadowColor    = 'rgba(0,0,0,0.32)';
  ctx.shadowBlur     = 24;
  ctx.shadowOffsetX  = 4;
  ctx.shadowOffsetY  = 10;

  const bodyGrad = ctx.createRadialGradient(
    cx - outerRx * 0.18, cy - outerRy * 0.28, outerRy * 0.05,
    cx, cy, outerRx * 1.12,
  );
  bodyGrad.addColorStop(0,    '#faf8f5');
  bodyGrad.addColorStop(0.45, '#f0ede8');
  bodyGrad.addColorStop(0.80, '#e0ddd6');
  bodyGrad.addColorStop(1,    '#c8c4bc');

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, outerRx, outerRy, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Edge outline
  ctx.strokeStyle = '#bab6ae';
  ctx.lineWidth   = 2.5;
  ctx.beginPath();
  ctx.ellipse(cx, cy, outerRx, outerRy, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ---- seat ring ----

function drawSeat(ctx, bowl) {
  const { cx, cy, outerRx, outerRy, waterRx, waterRy } = bowl;
  const seatRx  = outerRx * 0.875;
  const seatRy  = outerRy * 0.875;
  const innerRx = waterRx + 13;
  const innerRy = waterRy + 13;

  // Ring fill (evenodd)
  const seatGrad = ctx.createLinearGradient(
    cx - seatRx, cy - seatRy,
    cx + seatRx * 0.35, cy + seatRy * 0.45,
  );
  seatGrad.addColorStop(0,    '#f8f5f1');
  seatGrad.addColorStop(0.40, '#faf8f5');
  seatGrad.addColorStop(0.72, '#ece9e2');
  seatGrad.addColorStop(1,    '#d4d0c8');

  ctx.save();
  ctx.fillStyle = seatGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, seatRx, seatRy, 0, 0, Math.PI * 2);
  ctx.ellipse(cx, cy, innerRx, innerRy, 0, 0, Math.PI * 2, true);
  ctx.fill('evenodd');
  ctx.restore();

  // Outer edge
  ctx.strokeStyle = '#c4c0b8';
  ctx.lineWidth   = 1.5;
  ctx.beginPath();
  ctx.ellipse(cx, cy, seatRx, seatRy, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Inner edge (shadow)
  ctx.strokeStyle = 'rgba(40,30,20,0.22)';
  ctx.lineWidth   = 4;
  ctx.beginPath();
  ctx.ellipse(cx, cy, innerRx, innerRy, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Hinge bolts at back of seat (top of oval)
  const boltY = cy - seatRy + 20;
  for (const bx of [cx - 34, cx + 34]) {
    ctx.fillStyle = '#dbd7d0';
    ctx.beginPath();
    ctx.ellipse(bx, boltY, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b0aca4';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Specular highlight
    ctx.fillStyle = 'rgba(255,255,255,0.60)';
    ctx.beginPath();
    ctx.ellipse(bx - 3, boltY - 2.5, 4.5, 2.8, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---- bowl interior depth (porcelain walls visible from above) ----

function drawBowlDepth(ctx, bowl) {
  const { cx, cy, waterRx, waterRy } = bowl;
  const innerRx = waterRx + 13;
  const innerRy = waterRy + 13;

  // Dark annular shadow right at the rim transition
  ctx.strokeStyle = 'rgba(30,22,14,0.28)';
  ctx.lineWidth   = 7;
  ctx.beginPath();
  ctx.ellipse(cx, cy, innerRx, innerRy, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Curved porcelain interior (lighter in centre, shaded at edges)
  const porcelainGrad = ctx.createRadialGradient(
    cx - waterRx * 0.08, cy - waterRy * 0.18, waterRy * 0.08,
    cx, cy, Math.max(innerRx, innerRy),
  );
  porcelainGrad.addColorStop(0,    '#f0eeea');
  porcelainGrad.addColorStop(0.45, '#eae8e3');
  porcelainGrad.addColorStop(0.80, '#d4d0c8');
  porcelainGrad.addColorStop(1,    '#aeaaa2');

  ctx.fillStyle = porcelainGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, innerRx, innerRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bright rim highlight at top-left (light from above)
  ctx.strokeStyle = 'rgba(255,252,245,0.55)';
  ctx.lineWidth   = 2;
  ctx.beginPath();
  ctx.ellipse(cx - 2, cy - 4, innerRx - 2, innerRy - 2, 0, Math.PI * 1.35, Math.PI * 1.85);
  ctx.stroke();
}

// ---- water ----

function drawWater(ctx, bowl) {
  const { cx, cy, waterRx, waterRy } = bowl;

  const waterGrad = ctx.createRadialGradient(
    cx - waterRx * 0.22, cy - waterRy * 0.28, 0,
    cx, cy, Math.max(waterRx, waterRy),
  );
  waterGrad.addColorStop(0,    'rgba(205,228,245,0.78)');
  waterGrad.addColorStop(0.50, 'rgba(158,196,220,0.82)');
  waterGrad.addColorStop(0.88, 'rgba(100,150,185,0.88)');
  waterGrad.addColorStop(1,    'rgba(68,112,148,0.92)');

  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, waterRx, waterRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Specular highlight (bright ellipse, upper-left)
  ctx.fillStyle = 'rgba(245,255,255,0.42)';
  ctx.beginPath();
  ctx.ellipse(
    cx - waterRx * 0.24, cy - waterRy * 0.32,
    waterRx * 0.44, waterRy * 0.19,
    -0.22, 0, Math.PI * 2,
  );
  ctx.fill();

  // Concentric ripple rings
  ctx.strokeStyle = 'rgba(255,255,255,0.11)';
  ctx.lineWidth   = 1.5;
  for (let i = 1; i <= 3; i++) {
    const t = i / 3.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy, waterRx * t, waterRy * t, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// ---- drain ----

function drawDrain(ctx, bowl) {
  const { cx, cy, drainRx, drainRy } = bowl;

  // Dark drain opening
  ctx.fillStyle = '#192830';
  ctx.beginPath();
  ctx.ellipse(cx, cy, drainRx, drainRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Drain edge
  ctx.strokeStyle = 'rgba(70,115,148,0.65)';
  ctx.lineWidth   = 1.5;
  ctx.stroke();

  // Tiny inner shimmer
  ctx.fillStyle = 'rgba(75,128,165,0.50)';
  ctx.beginPath();
  ctx.ellipse(
    cx - drainRx * 0.28, cy - drainRy * 0.42,
    drainRx * 0.42, drainRy * 0.38,
    0, 0, Math.PI * 2,
  );
  ctx.fill();
}
