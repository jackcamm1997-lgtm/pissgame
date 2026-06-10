import { init as initRenderer } from './renderer.js';
import { init as initInput,  poll as pollInput, state as input } from './input.js';
import { startLoop } from './loop.js';
import { createBowlGeometry } from './entities/bowl.js';
import { Stream } from './entities/stream.js';
import { checkCollision, applySaturation, checkThresholds, stepFalling } from './physics.js';
import { loadLevel } from './levelLoader.js';
import { LEVELS } from './levels.js';
import * as audio from './audio.js';
import { drawBowl }   from './ui/drawBowl.js';
import { drawPapers } from './ui/drawPaper.js';
import { drawStream } from './ui/drawStream.js';
import {
  drawHUD,
  drawTitleOverlay,
  drawWinOverlay,
  drawFailOverlay,
  drawAllDoneOverlay,
} from './ui/hud.js';

// ---- Game State ----
// Single object holding everything. Phases: 'title' | 'playing' | 'win' | 'fail' | 'allDone'
const gs = {
  phase:       'title',
  levelIndex:  0,
  bladder:     null,
  papers:      [],
  stream:      null,
  bowl:        null,
};

let ctx;
let streamWasActive = false;

// ---- Boot ----

function init() {
  const { canvas, ctx: context } = initRenderer();
  ctx = context;
  initInput(canvas);
  gs.bowl = createBowlGeometry();
  startLoop(update, render);
}

// ---- Level Management ----

function startLevel(index) {
  if (index >= LEVELS.length) {
    gs.phase = 'allDone';
    return;
  }
  gs.levelIndex = index;
  const { bladder, papers } = loadLevel(LEVELS[index], gs.bowl);
  gs.bladder  = bladder;
  gs.papers   = papers;
  gs.stream   = new Stream(gs.bowl.streamSourceX, gs.bowl.streamSourceY);
  streamWasActive = false;
  gs.phase    = 'playing';
}

// ---- Update ----

function update(dt) {
  const { phase } = gs;

  // All non-playing phases just wait for a tap to advance
  if (phase !== 'playing') {
    if (input.justReleased) {
      if (phase === 'win') {
        startLevel(gs.levelIndex + 1);
      } else if (phase === 'title' || phase === 'allDone') {
        startLevel(0);
      } else { // 'fail'
        startLevel(gs.levelIndex);
      }
    }
    pollInput();
    return;
  }

  const { stream, bladder, papers, bowl } = gs;

  // Stream follows the pointer, but only while the bladder has pee left
  const shouldStream = input.active && !bladder.isEmpty();
  stream.active = shouldStream;

  if (shouldStream) {
    stream.targetX = clamp(input.x, bowl.leftWallX + 5, bowl.rightWallX - 5);
    stream.targetY = clamp(input.y, bowl.rimY + 15,     bowl.innerBottom - 15);
    stream.recompute();
    bladder.drain(dt);
    if (!streamWasActive) audio.startStream();
  } else {
    stream.arcPoints = [];
    if (streamWasActive) audio.stopStream();
  }
  streamWasActive = shouldStream;

  // Physics pipeline
  checkCollision(stream, papers);
  applySaturation(dt, papers);

  const fallingBefore = papers.filter(p => p.state === 'falling').length;
  checkThresholds(papers, bowl);
  if (papers.filter(p => p.state === 'falling').length > fallingBefore) audio.playSplash();

  stepFalling(dt, papers, bowl);

  // Win: every piece of paper has settled in the water
  if (papers.length > 0 && papers.every(p => p.state === 'settled')) {
    gs.phase = 'win';
    audio.stopStream();
    audio.playWin();
  }

  // Fail: no pee left but some paper hasn't settled yet
  if (bladder.isEmpty() && papers.some(p => p.state !== 'settled')) {
    gs.phase = 'fail';
    audio.stopStream();
    audio.playFail();
  }

  pollInput(); // clear single-frame flags at end of tick
}

// ---- Render ----

function render(_alpha) {
  // Background drawn by drawBowl
  drawBowl(ctx, gs.bowl);

  if (gs.phase === 'title') {
    drawTitleOverlay(ctx);
    return;
  }

  drawPapers(ctx, gs.papers);
  if (gs.stream?.active) drawStream(ctx, gs.stream);
  drawHUD(ctx, gs.bladder, gs.levelIndex);

  if (gs.phase === 'win')     drawWinOverlay(ctx, gs.levelIndex);
  if (gs.phase === 'fail')    drawFailOverlay(ctx);
  if (gs.phase === 'allDone') drawAllDoneOverlay(ctx);
}

// ---- Utility ----

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

// ---- Start ----
init();
