import { strict as assert } from "node:assert";
import { test } from "node:test";
import { check } from "./validate.mjs";

const english = { hi: "Hi {name}", link: "[Help]({url})", "x.description": "Short" };

test("good lines pass", () => {
  assert.deepEqual(check("hi", "Salut {name}", english), []);
  assert.deepEqual(check("link", "[Aide]({url})", english), []);
});

test("broken lines are caught", () => {
  assert.equal(check("nope", "x", english).length, 1);
  assert.equal(check("constructor", "x", english).length, 1);
  assert.equal(check("hi", 3, english).length, 1);
  assert.equal(check("hi", "Salut", english).length, 1);
  assert.equal(check("x.description", "a".repeat(101), english).length, 1);
});

test("links and mentions English does not have are caught", () => {
  for (const bad of ["https://x.io", "@everyone", "@here", "<@1>", "discord.gg/a", "[a](b.c)"])
    assert.equal(check("hi", `{name} ${bad}`, english).length, 1, bad);
});
