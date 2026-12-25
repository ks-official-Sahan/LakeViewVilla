import { it } from "node:test";
import assert from "node:assert";
import { readBody } from "./read-body.ts";

const post = (body: BodyInit, headers = {}) =>
  new Request("http://x/", { method: "POST", body, headers, duplex: "half" } as RequestInit);

it("readBody returns small bodies and refuses large ones, declared or not", async () => {
  assert.strictEqual(await readBody(post("සිංහල"), 100), "සිංහල");
  assert.strictEqual(await readBody(post("x".repeat(101)), 100), null);
  assert.strictEqual(await readBody(post("x", { "content-length": "101" }), 100), null);
  const endless = new ReadableStream({ pull: (c) => c.enqueue(new Uint8Array(60)) });
  assert.strictEqual(await readBody(post(endless), 100), null);
});
