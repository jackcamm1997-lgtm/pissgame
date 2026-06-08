import { BLADDER_DRAIN_RATE } from '../config.js';

export class Bladder {
  constructor(capacity) {
    this.capacity  = capacity;
    this.current   = capacity;
    this.drainRate = BLADDER_DRAIN_RATE;
  }

  drain(dt) {
    this.current = Math.max(0, this.current - this.drainRate * (dt / 1000));
  }

  get ratio() {
    return this.current / this.capacity;
  }

  isEmpty() {
    return this.current <= 0;
  }
}
