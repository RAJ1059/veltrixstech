/** Pure camera-path maths shared by the 3D scene and the HUD (no three.js import). */
export const STAGES = 4;

/** Choreographed scroll speed: the flight slows to a crawl at each stage centre. */
export function easeProgress(p: number, amount = 0.7): number {
  const k = 2 * Math.PI * STAGES;
  const v = p + (amount / k) * Math.sin(k * p);
  return Math.min(1, Math.max(0, v));
}

export const pathZ = (cp: number) => 14 - cp * 76;
export const pathY = (cp: number) => 2.6 + Math.pow(cp, 1.6) * 13;
