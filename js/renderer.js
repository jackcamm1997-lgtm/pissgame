import { CANVAS_W, CANVAS_H } from './config.js';

let canvas, ctx;

export function init() {
  canvas = document.getElementById('gameCanvas');
  ctx = canvas.getContext('2d');

  // Logical resolution is fixed; CSS scaling handles device differences
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;

  resize();
  window.addEventListener('resize', resize);

  return { canvas, ctx };
}

function resize() {
  const scaleX = window.innerWidth  / CANVAS_W;
  const scaleY = window.innerHeight / CANVAS_H;
  const scale  = Math.min(scaleX, scaleY);
  canvas.style.width  = `${Math.floor(CANVAS_W * scale)}px`;
  canvas.style.height = `${Math.floor(CANVAS_H * scale)}px`;
}

export function clear() {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
}

export function getCtx() {
  return ctx;
}
