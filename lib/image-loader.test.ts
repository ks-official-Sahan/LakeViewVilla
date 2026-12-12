import { test } from "node:test";
import assert from "node:assert/strict";
import loader from "./image-loader.mjs";

test("local photos map to the smallest made width at or above the ask", () => {
  assert.equal(loader({ src: "/villa/optimized/a.webp", width: 640 }), "/w/villa/optimized/a-768.webp");
  assert.equal(loader({ src: "/images/guides/b.webp", width: 384 }), "/w/images/guides/b-384.webp");
  assert.equal(loader({ src: "/villa/optimized/a.webp", width: 3840 }), "/w/villa/optimized/a-1920.webp");
});

test("anything else goes out unchanged", () => {
  for (const src of ["https://cf.bstatic.com/x.jpg", "/villa/new/a.webp", "/images/optimized/a.jpeg"])
    assert.equal(loader({ src, width: 640 }), src);
});
