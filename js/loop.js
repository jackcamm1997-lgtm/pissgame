// Fixed-timestep game loop with interpolated rendering.
// Prevents physics from running at different speeds on high-refresh displays.
const FIXED_STEP = 16; // ms per logic tick (~60fps)

export function startLoop(update, render) {
  let lastTimestamp = null;
  let accumulator = 0;

  function tick(timestamp) {
    if (lastTimestamp === null) lastTimestamp = timestamp;

    const rawDelta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    // Cap delta to avoid a spiral of death after tab switch / resize
    const delta = Math.min(rawDelta, 100);
    accumulator += delta;

    while (accumulator >= FIXED_STEP) {
      update(FIXED_STEP);
      accumulator -= FIXED_STEP;
    }

    // Alpha is how far through the current tick we are (for future interpolation)
    render(accumulator / FIXED_STEP);

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}
