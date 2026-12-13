const test = require("node:test");
const assert = require("node:assert");
const { server, timeResponse } = require("./server");

test("unit: uses the message, or a default", () => {
  const now = new Date("2026-01-01T00:00:00Z");
  assert.deepStrictEqual(timeResponse("Hi", now), { message: "Hi", time: "2026-01-01T00:00:00.000Z" });
  assert.strictEqual(timeResponse(undefined, now).message, "No message set");
});

test("integration: page, API and unknown address", async (t) => {
  server.listen(0); // 0 = any free port
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;

  const page = await fetch(base + "/");
  assert.strictEqual(page.status, 200);
  assert.ok((await page.text()).includes("Time App"));

  const api = await fetch(base + "/api/time");
  assert.strictEqual(api.status, 200);
  assert.ok((await api.json()).time);

  assert.strictEqual((await fetch(base + "/nope")).status, 404);
});
