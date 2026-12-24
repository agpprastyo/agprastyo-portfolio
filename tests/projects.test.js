import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { PROJECTS, getProject } from "../src/data/projects.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const readRepoFile = (relativePath) =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const EXPECTED_SCREENSHOTS = {
  lokakas: [
    "https://assets.agprastyo.com/projects/lokakas/landing.png",
    "https://assets.agprastyo.com/projects/lokakas/pos-cashier.png",
    "https://assets.agprastyo.com/projects/lokakas/dashboard.png",
  ],
  kinetiq: [
    "https://assets.agprastyo.com/projects/kinetiq/desktop-hero-dark.png",
    "https://assets.agprastyo.com/projects/kinetiq/card-dark-1440.png",
    "https://assets.agprastyo.com/projects/kinetiq/list-dark-1440.png",
  ],
};

const CASES = [
  ["lokakas", ["cloudflare workers", "hono", "better auth", "d1", "kv", "r2", "ordersyncdo", "durable objects", "midtrans", "qris", "esc/pos"]],
  ["kinetiq", ["go fiber", "redis streams", "xreadgroup", "consumer", "postgresql", "timescaledb", "sveltekit 5", "hmac", "webhook"]],
];

describe("shared project data", () => {
  it("exposes both projects with unique ids and expected slugs", () => {
    assert.deepEqual(
      PROJECTS.map((project) => project.id),
      ["lokakas", "kinetiq"]
    );
    assert.equal(getProject("lokakas")?.name, "LokaKas");
    assert.equal(getProject("kinetiq")?.name, "Kinetiq");
    assert.equal(getProject("missing"), undefined);
  });

  it("serves every screenshot from the R2 asset host and never local paths", () => {
    for (const project of PROJECTS) {
      const expected = EXPECTED_SCREENSHOTS[project.id];
      assert.ok(expected, `missing expected screenshot list for ${project.id}`);

      assert.equal(project.screenshots.length, expected.length);
      for (const [index, shot] of project.screenshots.entries()) {
        assert.equal(shot.src, expected[index]);
        assert.match(shot.src, /^https:\/\/assets\.agprastyo\.com\/projects\//);
        assert.ok(!shot.src.includes("/src/"));
        assert.ok(shot.src.endsWith(".png"));
        assert.ok(shot.alt.trim().length > 20, "screenshot needs descriptive alt text");
        assert.ok(shot.caption.trim().length > 20, "screenshot needs caption text");
      }

      assert.ok(project.screenshotNote?.trim().length > 20);
    }
  });

  it("labels demo/seed screenshots honestly instead of claiming production metrics", () => {
    const lokakas = getProject("lokakas");
    const kinetiq = getProject("kinetiq");

    const lokakasNote = `${lokakas.screenshotNote} ${lokakas.screenshots
      .map((shot) => shot.caption)
      .join(" ")}`.toLowerCase();
    assert.match(lokakasNote, /demo|seed/);
    assert.match(lokakasNote, /dashboard/);
    assert.match(lokakasNote, /preview|v0\.5\.0/);

    const kinetiqNote = `${kinetiq.screenshotNote} ${kinetiq.screenshots
      .map((shot) => shot.caption)
      .join(" ")}`.toLowerCase();
    assert.match(kinetiqNote, /demo/);
    assert.match(kinetiqNote, /illustrative/);
    assert.match(kinetiqNote, /not production/);
  });

  it("includes the required architecture diagram nodes for each project", () => {
    for (const [projectId, tokens] of CASES) {
      const project = getProject(projectId);
      assert.ok(project.architecture?.mermaid, `${projectId} needs a Mermaid diagram`);
      assert.match(project.architecture.mermaid, /^flowchart /);
      const chart = project.architecture.mermaid.toLowerCase();
      for (const token of tokens) {
        assert.ok(
          chart.includes(token),
          `${projectId} diagram should mention "${token}"`
        );
      }
      assert.ok(project.architecture.name.trim().length > 10);
      assert.ok(project.architecture.description.trim().length > 40);
      assert.ok(project.architecture.steps.length >= 4);
      for (const step of project.architecture.steps) {
        assert.ok(typeof step === "string" && step.trim().length > 5);
      }
    }

    const lokakasChart = getProject("lokakas").architecture.mermaid;
    assert.match(lokakasChart, /Client \/ POS Device/);
    assert.match(lokakasChart, /Cloudflare Workers/);
    assert.match(lokakasChart, /OrderSyncDO/);

    const kinetiqChart = getProject("kinetiq").architecture.mermaid;
    assert.match(kinetiqChart, /Batch Consumer/);
    assert.match(kinetiqChart, /SvelteKit 5 Dashboard/);
    assert.match(kinetiqChart, /HMAC Webhooks/);
  });

  it("documents decisions, trade-offs, build notes, edge cases, security, and reliability", () => {
    for (const project of PROJECTS) {
      const sections = project.caseStudy?.sections || [];
      assert.ok(project.caseStudy?.lead?.trim().length > 80);
      assert.deepEqual(
        sections.map((section) => section.id),
        ["decisions", "build", "edges", "security", "reliability"]
      );

      const decisions = sections[0].decisions || [];
      assert.ok(decisions.length >= 5, "case study needs architecture decisions");
      for (const decision of decisions) {
        assert.ok(decision.title.trim().length > 10);
        assert.ok(decision.tradeoff.trim().length > 5);
        assert.ok(decision.body.trim().length > 80);
      }

      for (const section of sections.slice(1)) {
        assert.ok(
          Array.isArray(section.bullets) && section.bullets.length >= 4,
          `${project.id}/${section.id} needs at least four notes`
        );
        for (const bullet of section.bullets) {
          assert.ok(bullet.label.trim().length >= 3);
          assert.ok(bullet.text.trim().length > 40);
        }
      }
    }
  });

  it("keeps implementation facts grounded and omits internal employer details", () => {
    const serialized = JSON.stringify(PROJECTS).toLowerCase();
    assert.ok(!serialized.includes("dealls"), "project data must not mention internal employer details");
    assert.ok(!serialized.includes("kirimkarya"));
    assert.ok(!serialized.includes("single-port"));

    const lokakasText = JSON.stringify(getProject("lokakas")).toLowerCase();
    assert.match(lokakasText, /idempotenc/);
    assert.match(lokakasText, /aes-256-gcm/);
    assert.match(lokakasText, /pbkdf2/);
    assert.match(lokakasText, /indexeddb/);
    assert.match(lokakasText, /turnstile/);
    assert.match(lokakasText, /websocket hibernation/);

    const kinetiqText = JSON.stringify(getProject("kinetiq")).toLowerCase();
    assert.match(kinetiqText, /xautoclaim/);
    assert.match(kinetiqText, /dead letter/);
    assert.match(kinetiqText, /brin/);
    assert.match(kinetiqText, /timestamp/);
    assert.match(kinetiqText, /ssrf/);
    assert.match(kinetiqText, /adr-001/);
  });
});

describe("v1 and v2 stay synchronized on shared data", () => {
  it("v1 and v2 components import the shared project module", () => {
    const consumers = [
      ["src/components/Projects.jsx", "../data/projects"],
      ["src/v2/components/ProjectsTile.jsx", "../../data/projects"],
      ["src/v2/components/ArchitectureTile.jsx", "../../data/projects"],
    ];

    for (const [file, importPath] of consumers) {
      const source = readRepoFile(file);
      const hasImport =
        source.includes(`from "${importPath}"`) ||
        source.includes(`from '${importPath}'`);
      assert.ok(
        hasImport,
        `${file} should consume ${importPath}`
      );
    }
  });

  it("removes legacy hardcoded project copy from both versions", () => {
    const files = [
      "src/components/Projects.jsx",
      "src/components/ProjectCard.jsx",
      "src/v2/components/ProjectsTile.jsx",
      "src/v2/components/ArchitectureTile.jsx",
    ];

    for (const file of files) {
      const source = readRepoFile(file).toLowerCase();
      assert.ok(!source.includes("kirimkarya"), `${file} still has legacy project copy`);
      assert.ok(!source.includes("single-port"), `${file} still has legacy project copy`);
    }
  });

  it("shares the gallery and case-study renderers across versions", () => {
    const projectCard = readRepoFile("src/components/ProjectCard.jsx");
    const projectsTile = readRepoFile("src/v2/components/ProjectsTile.jsx");

    for (const source of [projectCard, projectsTile]) {
      assert.match(source, /ScreenshotGallery/);
      assert.match(source, /ProjectCaseStudy/);
      assert.match(source, /screenshots/);
      assert.match(source, /caseStudy/);
    }
  });
});
