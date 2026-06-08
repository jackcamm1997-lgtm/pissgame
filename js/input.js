// Unified touch/mouse input. Poll-based — flags accumulate between calls to poll().
// Only the primary pointer (first touch or left mouse) is tracked.

export const state = {
  active: false,       // is pointer currently down?
  x: 0,
  y: 0,
  justPressed: false,  // true from press until next poll()
  justReleased: false, // true from release until next poll()
};

let _canvas = null;

export function init(canvas) {
  _canvas = canvas;

  canvas.addEventListener('mousedown',  e => onStart(toCanvas(e)));
  canvas.addEventListener('mousemove',  e => { if (state.active) onMove(toCanvas(e)); });
  window .addEventListener('mouseup',   () => onEnd());

  canvas.addEventListener('touchstart', e => { e.preventDefault(); onStart(toCanvas(e.touches[0])); }, { passive: false });
  canvas.addEventListener('touchmove',  e => { e.preventDefault(); onMove(toCanvas(e.touches[0]));  }, { passive: false });
  canvas.addEventListener('touchend',   e => { e.preventDefault(); onEnd(); },                         { passive: false });
}

// Call at the END of each update tick to reset single-frame flags.
export function poll() {
  state.justPressed  = false;
  state.justReleased = false;
}

function toCanvas(e) {
  const rect   = _canvas.getBoundingClientRect();
  const scaleX = _canvas.width  / rect.width;
  const scaleY = _canvas.height / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top)  * scaleY,
  };
}

function onStart(pos) {
  state.active       = true;
  state.x            = pos.x;
  state.y            = pos.y;
  state.justPressed  = true;
}

function onMove(pos) {
  state.x = pos.x;
  state.y = pos.y;
}

function onEnd() {
  state.active        = false;
  state.justReleased  = true;
}
