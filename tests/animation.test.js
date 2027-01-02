import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const css = readFileSync(path.join(repoRoot, "src/index.css"), "utf8");

describe("animasi diagram arsitektur", () => {
    it("menggunakan keyframes murni CSS (fade-up grup dan titik konektor)", () => {
        assert.ok(css.includes("@keyframes flow-fade-up"), "harus memiliki keyframes flow-fade-up");
        assert.ok(css.includes("@keyframes flow-dot"), "harus memiliki keyframes flow-dot");
        assert.ok(css.includes("animate-flow-fade-up"), "harus memiliki utilitas fade-up grup");
        assert.ok(css.includes("animate-flow-dot"), "harus memiliki utilitas titik konektor");
        assert.ok(css.includes("forwards"), "grup harus tetap tampil setelah fade-in");
        assert.ok(
            css.includes("translate(-50%, 0)") && css.includes("translate(-50%, 34px)"),
            "titik konektor harus tetap terpusat saat bergerak turun"
        );
    });

    it("mematikan seluruh animasi saat prefers-reduced-motion: reduce", () => {
        assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"), "harus memiliki aturan reduced-motion");
        assert.ok(css.includes("animation: none !important"), "animasi harus dimatikan pada reduced-motion");
    });
});
