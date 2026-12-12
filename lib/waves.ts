// Linear water waves running up a beach, seen from above. Metres, seconds, radians.
// Pure, so lib/waves.test.ts can check the physics; drawn by the shader in components/site/sea.tsx.
const G = 9.81;

/** McCowan's breaker index: a wave breaks once its height passes this share of the depth. */
export const GAMMA = 0.78;

/** Wavenumber k at depth h for angular frequency w, from the dispersion relation w² = g·k·tanh(k·h): Eckart's estimate, then Newton. */
export function waveNumber(w: number, h: number) {
  const k0 = (w * w) / G;
  let k = k0 / Math.sqrt(Math.tanh(k0 * h));
  for (let i = 0; i < 3; i++) {
    const t = Math.tanh(k * h);
    k -= (G * k * t - w * w) / (G * t + G * k * h * (1 - t * t));
  }
  return k;
}

/** Group velocity: the speed of a wave's energy, which sets how much it grows as the water shoals. */
export const groupSpeed = (w: number, k: number, h: number) => (w / k) * (0.5 + (k * h) / Math.sinh(2 * k * h));

/**
 * Depth (m) at distance d (m) from the waterline on an equilibrium sand beach: Dean's h = A·d^(2/3)
 * (A = 0.1 for medium sand), with the steeper planar foreshore the swash cuts near the water.
 */
export const dean = (d: number, A = 0.1, foreshore = 1 / 12) =>
  Math.max(Math.min(d * foreshore, A * Math.cbrt(d * d)), 0.02);

/** A train of waves as it arrives from the open sea: period (s), height (m), angle to the beach's normal, phase offset (rad). */
export type Train = { period: number; height: number; angle: number; offset: number };

/**
 * One train over a beach with the given depth profile, tabulated by distance from the waterline d (m), from `far` to 0.
 * Snell's law keeps the alongshore wavenumber kx fixed, so crests slow, crowd and turn to face the beach.
 * phase: the cross-shore wavenumber ky integrated from `far`. height: shoaled and refracted with the energy flux kept,
 * before breaking caps it.
 */
export function shoal(train: Train, depth: (d: number) => number, far: number, step = 0.25) {
  const w = (2 * Math.PI) / train.period;
  const kFar = waveNumber(w, depth(far));
  const kx = kFar * Math.sin(train.angle);
  const fluxFar = groupSpeed(w, kFar, depth(far)) * Math.cos(train.angle);
  const n = Math.ceil(far / step) + 1;
  const d = new Float32Array(n);
  const ky = new Float32Array(n);
  const phase = new Float32Array(n);
  const height = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    d[i] = Math.max(far - i * step, 0);
    const h = depth(d[i]);
    const k = waveNumber(w, h);
    ky[i] = Math.sqrt(Math.max(k * k - kx * kx, 1e-9));
    if (i) phase[i] = phase[i - 1] + ((ky[i - 1] + ky[i]) / 2) * (d[i - 1] - d[i]);
    height[i] = train.height * Math.sqrt(fluxFar / (groupSpeed(w, k, h) * (ky[i] / k)));
  }
  return { ...train, w, kx, d, ky, phase, height, total: phase[n - 1] };
}

/** How near a wave of height H in depth h is to breaking: 1 is the breaking point. */
export const breakRatio = (H: number, h: number) => H / (GAMMA * h);

/**
 * Stockdon et al. (2006): how far up a beach of slope beta waves of deep-water height H0 (m) and period T (s) reach,
 * as vertical heights (m): the mean rise of the water (setup), and the swash of single waves and of the slow surf beat.
 */
export function runup(H0: number, T: number, beta: number) {
  const s = Math.sqrt(H0 * ((G * T * T) / (2 * Math.PI)));
  return { setup: 0.35 * beta * s, incident: 0.75 * beta * s, infragravity: 0.06 * s };
}
