import { test } from "node:test";
import assert from "node:assert/strict";
import { breakRatio, dean, runup, shoal, waveNumber } from "./waves.ts";

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) < tol, `${a} not near ${b}`);

test("wavenumber solves the dispersion relation, and meets its deep and shallow limits", () => {
  const w = (2 * Math.PI) / 8;
  for (const h of [0.05, 0.5, 3, 40]) {
    const k = waveNumber(w, h);
    assert.ok(Math.abs(9.81 * k * Math.tanh(k * h) - w * w) < 1e-9);
  }
  assert.ok(Math.abs(waveNumber(w, 500) / ((w * w) / 9.81) - 1) < 1e-6); // deep: L = gT²/2π
  assert.ok(Math.abs(waveNumber(w, 0.05) / (w / Math.sqrt(9.81 * 0.05)) - 1) < 0.01); // shallow: c = √(gh)
});

test("Dean's profile deepens as d^(2/3), with a planar foreshore at the water", () => {
  near(dean(150), 0.1 * 150 ** (2 / 3), 1e-9); // 2.82 m
  near(dean(1), 1 / 12, 1e-12);
  near(dean(0), 0.02, 1e-12);
  assert.ok(dean(80) > dean(40) && dean(40) / 40 < dean(10) / 10); // deeper offshore, flatter as it goes
});

test("towards the beach crests crowd, grow and break", () => {
  const t = shoal({ period: 6, height: 0.4, angle: 0.3, offset: 0 }, dean, 80);
  const last = t.d.length - 1;
  const spacing = (i: number) => (t.d[i] - t.d[i + 1]) / (t.phase[i + 1] - t.phase[i]);
  const i = last - 8; // 2 m out
  assert.ok(spacing(i) < spacing(0) / 2);
  assert.ok(t.height[i] > t.height[0]);
  assert.ok(t.ky[i] > t.ky[0]);
  assert.ok(breakRatio(t.height[0], dean(t.d[0])) < 1);
  assert.ok(breakRatio(t.height[i], dean(t.d[i])) > 1);
});

test("Stockdon run-up: setup, incident and infragravity swash", () => {
  const r = runup(1, 10, 0.1); // H0·L0 = 156.1 m²
  near(r.setup, 0.437, 0.002);
  near(r.incident, 0.937, 0.002);
  near(r.infragravity, 0.75, 0.002);
});
