import { describe, it } from "node:test";
import assert from "node:assert";
import { readdirSync } from "node:fs";
import { GUIDES } from "../data/guides.ts";
import { LISTINGS } from "../data/listings.ts";

const folders = (dir: string) =>
  readdirSync(new URL(`../app/${dir}`, import.meta.url), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

// The sitemap and every link are built from the data; the routes are folders.
// A slug with no folder is a published link that returns 404.
describe("static routes match their data", () => {
  it("every guide has a route folder, and every folder a guide", () => {
    assert.deepStrictEqual(folders("guides"), GUIDES.map((g) => g.slug).sort());
  });

  it("every Listing has a link route, and every link route a Listing", () => {
    assert.deepStrictEqual(folders("links"), Object.keys(LISTINGS).sort());
  });
});
