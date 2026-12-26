import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";

// Mirror the application's TypeScript alias for Node's built-in test runner.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/lib/")) {
      const url = new URL(`../${specifier.slice(2)}.ts`, import.meta.url);
      return nextResolve(url.href, context);
    }
    return nextResolve(specifier, context);
  },
});

const { localePath, switchLocalePath } = await import("../lib/i18n.ts");
const { getProjects } = await import("../lib/projects.ts");
const { awards } = await import("../lib/data/awards.ts");

test("switching the language keeps the same page and is reversible", () => {
  for (const path of ["/", "/projects", "/projects/fitai", "/korea"]) {
    const korean = localePath("ko", path);
    assert.notEqual(korean, path);
    assert.equal(localePath("en", path), path);
    assert.equal(switchLocalePath(path), korean);
    assert.equal(switchLocalePath(korean), path);
  }
});

test("every project is fully translated into English", () => {
  const english = getProjects("en");

  for (const [index, korean] of getProjects("ko").entries()) {
    const project = english[index];
    assert.equal(project.slug, korean.slug);
    assert.doesNotMatch(JSON.stringify(project), /[가-힣]/);
    assert.equal(project.contributions.length, korean.contributions.length);
    assert.equal(project.troubleshooting.length, korean.troubleshooting.length);
  }
});

test("every award has an English name", () => {
  for (const { event, award } of awards) {
    assert.doesNotMatch(`${event.en}${award.en}`, /[가-힣]/);
  }
});

test("English project images exist", () => {
  for (const { image } of getProjects("en")) {
    if (image) {
      assert.ok(existsSync(new URL(`../public${image}`, import.meta.url)));
    }
  }
});
