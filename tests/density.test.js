import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import {
  COMPACT_DENSITY,
  DEFAULT_DENSITY,
  DENSITY_STORAGE_KEY,
  applyDensity,
  normalizeDensity,
  readDensity,
  writeDensity,
} from "../src/lib/density.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const readRepoFile = (relativePath) =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const createMemoryStorage = (initial = {}) => {
  const store = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
  };
};

describe("display density preference", () => {
  it("defaults to comfortable when nothing is stored", () => {
    const storage = createMemoryStorage();
    assert.equal(readDensity(storage), DEFAULT_DENSITY);
  });

  it("reads a stored compact preference", () => {
    const storage = createMemoryStorage({ [DENSITY_STORAGE_KEY]: "compact" });
    assert.equal(readDensity(storage), COMPACT_DENSITY);
  });

  it("normalizes unknown values to comfortable", () => {
    assert.equal(normalizeDensity(undefined), "comfortable");
    assert.equal(normalizeDensity("dense"), "comfortable");
    assert.equal(normalizeDensity("compact"), "compact");
    const storage = createMemoryStorage({ [DENSITY_STORAGE_KEY]: "bogus" });
    assert.equal(readDensity(storage), "comfortable");
  });

  it("persists the chosen density to storage", () => {
    const storage = createMemoryStorage();
    assert.equal(writeDensity("compact", storage), "compact");
    assert.equal(storage.getItem(DENSITY_STORAGE_KEY), "compact");
    assert.equal(readDensity(storage), "compact");

    assert.equal(writeDensity("comfortable", storage), "comfortable");
    assert.equal(storage.getItem(DENSITY_STORAGE_KEY), "comfortable");
  });

  it("falls back safely when storage throws", () => {
    const throwingStorage = {
      getItem() {
        throw new Error("blocked");
      },
      setItem() {
        throw new Error("blocked");
      },
    };

    assert.equal(readDensity(throwingStorage), "comfortable");
    assert.doesNotThrow(() => writeDensity("compact", throwingStorage));
  });

  it("applies the density attribute to the root element", () => {
    const attributes = {};
    const root = {
      setAttribute(name, value) {
        attributes[name] = value;
      },
    };

    assert.equal(applyDensity("compact", root), "compact");
    assert.equal(attributes["data-density"], "compact");

    applyDensity("unexpected", root);
    assert.equal(attributes["data-density"], "comfortable");
  });

  it("sets density before React renders to avoid a flash", () => {
    const html = readRepoFile("index.html");
    assert.match(html, /localStorage\.getItem\('portfolio-density'\)/);
    assert.match(html, /setAttribute\('data-density'/);
  });
});
