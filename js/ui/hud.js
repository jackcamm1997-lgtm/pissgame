import { CANVAS_W, CANVAS_H } from '../config.js';
import { LEVELS } from '../levels.js';

// ---- In-game HUD (bladder bar + level label) ----

export function drawHUD(ctx, bladder, levelIndex) {
  if (!bladder) return;
  drawBladderBar(ctx, bladder);
  drawLevelLabel(ctx, levelIndex);
}

function drawBladderBar(ctx, bladder) {
  const barW  = 22;
  const barH  = 190;
  const barX  = 14;
  const barY  = (CANVAS_H - barH) / 2;
  const ratio = bladder.ratio;

  // Background track
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  roundRect(ctx, barX - 3, barY - 3, barW + 6, barH + 6, 7);
  ctx.fill();

  ctx.fillStyle = '#222';
  roundRect(ctx, barX, barY, barW, barH, 5);
  ctx.fill();

  // Fill (from bottom up)
  const fillH = barH * ratio;
  const fillY = barY + barH - fillH;

  if (fillH > 1) {
    // Pulse red when almost empty
    let fillColor;
    if (ratio < 0.2) {
      const pulse = 0.5 + 0.5 * Math.sin(Date.now() * 0.012);
      const g     = Math.round(60 * ratio * 5 * (1 - pulse));
      fillColor   = `rgb(255,${g},0)`;
    } else {
      fillColor = '#FFD700';
    }

    ctx.fillStyle = fillColor;
    roundRect(ctx, barX, fillY, barW, fillH, 5);
    ctx.fill();

    // Shine on bar
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    roundRect(ctx, barX + 3, fillY + 3, barW / 2 - 3, Math.max(0, fillH - 6), 3);
    ctx.fill();
  }

  // Label above bar
  ctx.fillStyle     = '#fff';
  ctx.font          = 'bold 10px sans-serif';
  ctx.textAlign     = 'center';
  ctx.textBaseline  = 'middle';
  ctx.fillText('PEE', barX + barW / 2, barY - 12);
}

function drawLevelLabel(ctx, levelIndex) {
  const level = LEVELS[levelIndex];
  if (!level) return;

  const lx = CANVAS_W - 100;
  const ly = 12;
  const lw = 88;
  const lh = 28;

  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  roundRect(ctx, lx, ly, lw, lh, 7);
  ctx.fill();

  ctx.fillStyle     = '#FFD700';
  ctx.font          = 'bold 14px sans-serif';
  ctx.textAlign     = 'center';
  ctx.textBaseline  = 'middle';
  ctx.fillText(level.label, lx + lw / 2, ly + lh / 2);
}

// ---- Overlay screens ----

export function drawTitleOverlay(ctx) {
  overlay(ctx, 'rgba(0,0,0,0.58)');

  bigText(ctx, 'Pee Splash!', '#FFD700', 52, CANVAS_H * 0.28);

  smallText(ctx, 'Wee on the toilet paper to make it fall!', '#fff', 18, CANVAS_H * 0.43);
  smallText(ctx, 'Hold to stream  •  Drag to aim', '#ddd', 17, CANVAS_H * 0.50);
  smallText(ctx, 'Aim at skidmarks — they need extra soaking!', '#ddd', 15, CANVAS_H * 0.57);

  pulsingText(ctx, 'Tap to Play', '#FFD700', 28, CANVAS_H * 0.72);
}

export function drawWinOverlay(ctx, levelIndex) {
  overlay(ctx, 'rgba(0,90,0,0.62)');

  bigText(ctx, 'SPLASH!', '#FFD700', 60, CANVAS_H * 0.33);

  const isLast = levelIndex >= LEVELS.length - 1;
  smallText(ctx, isLast ? 'You beat all levels!' : `Level ${levelIndex + 1} cleared!`, '#fff', 22, CANVAS_H * 0.50);
  pulsingText(ctx, isLast ? 'Tap to Play Again' : 'Tap for Next Level', '#FFD700', 26, CANVAS_H * 0.66);
}

export function drawFailOverlay(ctx) {
  overlay(ctx, 'rgba(130,0,0,0.62)');

  bigText(ctx, 'Empty Tank!', '#FFD700', 46, CANVAS_H * 0.33);
  smallText(ctx, "You ran out of pee!", '#fff', 22, CANVAS_H * 0.50);
  pulsingText(ctx, 'Tap to Try Again', '#FFD700', 26, CANVAS_H * 0.66);
}

export function drawAllDoneOverlay(ctx) {
  overlay(ctx, 'rgba(0,0,0,0.72)');

  bigText(ctx, 'All Done!', '#FFD700', 50, CANVAS_H * 0.30);
  smallText(ctx, "You're a Pee Master!", '#fff', 22, CANVAS_H * 0.46);
  smallText(ctx, '5 / 5 levels complete', '#aed', 18, CANVAS_H * 0.54);
  pulsingText(ctx, 'Tap to Play Again', '#FFD700', 26, CANVAS_H * 0.68);
}

// ---- Helpers ----

function overlay(ctx, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
}

function bigText(ctx, text, color, size, y) {
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle    = 'rgba(0,0,0,0.4)';
  ctx.font         = `bold ${size}px sans-serif`;
  ctx.fillText(text, CANVAS_W / 2 + 3, y + 3);
  ctx.fillStyle    = color;
  ctx.fillText(text, CANVAS_W / 2, y);
}

function smallText(ctx, text, color, size, y) {
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle    = color;
  ctx.font         = `${size}px sans-serif`;
  ctx.fillText(text, CANVAS_W / 2, y);
}

function pulsingText(ctx, text, color, size, y) {
  const alpha = 0.65 + 0.35 * Math.sin(Date.now() * 0.004);
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.font         = `bold ${size}px sans-serif`;
  ctx.globalAlpha  = alpha;
  ctx.fillStyle    = color;
  ctx.fillText(text, CANVAS_W / 2, y);
  ctx.globalAlpha  = 1;
}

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
