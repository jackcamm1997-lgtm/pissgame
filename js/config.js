// Logical canvas resolution — all game coordinates are in this space.
// CSS scaling makes it fill any screen size.
export const CANVAS_W = 400;
export const CANVAS_H = 700;

// Physics
export const GRAVITY = 1100;          // px/s²
export const SOAK_RATE = 0.38;        // saturation units/sec when stream hits paper
export const SKIDMARK_EXTRA = 0.65;   // extra saturation needed per skidmark
export const WATER_BOUNCE = 0.08;     // how much paper bounces when it hits water
export const ANGULAR_DAMPING = 0.96;  // rotational drag per physics tick
export const LINEAR_DAMPING = 0.995;  // horizontal drag per physics tick
export const SETTLE_VELOCITY = 10;    // px/s below which a falling paper "settles"

// Stream
export const ARC_POINTS = 22;
export const STREAM_GRAVITY_SCALE = 0.004; // controls arc droop (scales with dist²)
export const STREAM_WIDTH = 6;             // stroke width in px

// Bladder drain
export const BLADDER_DRAIN_RATE = 110;    // units/sec while streaming

// Bowl geometry (as fractions of canvas size, computed in bowl.js)
export const BOWL_RIM_Y_RATIO   = 0.18;
export const BOWL_WATER_Y_RATIO = 0.82;
export const BOWL_LEFT_X_RATIO  = 0.15;
export const BOWL_RIGHT_X_RATIO = 0.85;
export const BOWL_CURVE_PX      = 28;  // how much the walls curve inward at mid-bowl
