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
    "https://assets.agprastyo.com/projects/kinetiq/desktop-hero-light.png",
    "https://assets.agprastyo.com/projects/kinetiq/desktop-hero-dark.png",
    "https://assets.agprastyo.com/projects/kinetiq/card-dark-1440.png",
    "https://assets.agprastyo.com/projects/kinetiq/list-dark-1440.png",
  ],
};

const EXPECTED_COVERS = {
  lokakas: "https://assets.agprastyo.com/projects/lokakas/cover-hero.png",
  kinetiq: "https://assets.agprastyo.com/projects/kinetiq/cover-hero-light.png",
};

const CASES = [
  [
    "lokakas",
    [
      "cloudflare workers",
      "hono",
      "better auth",
      "d1",
      "kv",
      "r2",
      "ordersyncdo",
      "durable object",
      "midtrans",
      "qris",
      "esc/pos",
    ],
  ],
  [
    "kinetiq",
    [
      "go fiber",
      "redis streams",
      "xreadgroup",
      "consumer",
      "postgresql",
      "timescaledb",
      "sveltekit 5",
      "hmac",
      "webhook",
    ],
  ],
];

const serializeArchitecture = (architecture) =>
  [
    architecture.name,
    architecture.description,
    ...(architecture.layers || []).flatMap((layer) => [
      layer.title,
      ...(layer.nodes || []).flatMap((node) => [node.title, node.detail]),
    ]),
    ...(architecture.links || []).map((link) => link.label),
    ...(architecture.steps || []),
  ]
    .join(" ")
    .toLowerCase();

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

  it("provides a dedicated R2 cover banner crop for every project modal", () => {
    for (const project of PROJECTS) {
      const cover = project.cover;
      assert.ok(cover, `${project.id} needs a cover image`);
      assert.equal(cover.src, EXPECTED_COVERS[project.id]);
      assert.match(cover.src, /^https:\/\/assets\.agprastyo\.com\/projects\//);
      assert.ok(cover.src.endsWith(".png"));
      assert.ok(cover.alt.trim().length > 20);
      assert.ok(cover.position.trim().length > 2);
    }

    const lokakasCover = getProject("lokakas").cover;
    assert.match(lokakasCover.src, /lokakas\/cover-hero\.png$/);
    assert.equal(lokakasCover.position, "left center");

    const kinetiqCover = getProject("kinetiq").cover;
    assert.match(kinetiqCover.src, /kinetiq\/cover-hero-light\.png$/);
    assert.equal(kinetiqCover.position, "center");
  });

  it("points project actions at real sites with clear labels", () => {
    const lokakas = getProject("lokakas");
    assert.equal(lokakas.demoUrl, "https://lokakas.agprastyo.com");
    assert.equal(lokakas.demoLabel, "Live Demo");

    const kinetiq = getProject("kinetiq");
    assert.equal(kinetiq.demoUrl, "https://kinetiq.agprastyo.com");
    assert.equal(kinetiq.demoLabel, "Visit site");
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

  it("describes both systems with structured, theme-neutral architecture layers", () => {
    for (const [projectId, tokens] of CASES) {
      const project = getProject(projectId);
      const architecture = project.architecture;

      assert.ok(architecture, `${projectId} needs an architecture diagram`);
      assert.equal(
        "mermaid" in architecture,
        false,
        `${projectId} should use structured layers instead of Mermaid strings`
      );

      const serialized = serializeArchitecture(architecture);
      for (const token of tokens) {
        assert.ok(
          serialized.includes(token),
          `${projectId} diagram should mention "${token}"`
        );
      }

      assert.ok(architecture.name.trim().length > 10);
      assert.ok(architecture.description.trim().length > 40);
      assert.ok(architecture.layers.length >= 3, `${projectId} needs at least three layers`);
      assert.equal(
        architecture.links.length,
        architecture.layers.length - 1,
        `${projectId} should label each connection between layers`
      );
      assert.ok(architecture.steps.length >= 4);
      for (const step of architecture.steps) {
        assert.ok(typeof step === "string" && step.trim().length > 5);
      }

      for (const layer of architecture.layers) {
        assert.ok(layer.id && layer.title);
        assert.ok(layer.nodes.length >= 2, `${projectId}/${layer.id} needs nodes`);
        for (const node of layer.nodes) {
          assert.ok(node.title.trim().length > 1);
          assert.ok(node.detail.trim().length > 2);
        }
      }
    }

    const kinetiqLayers = getProject("kinetiq").architecture.layers.map(
      (layer) => layer.id
    );
    assert.deepEqual(kinetiqLayers, [
      "clients",
      "ingest",
      "stream",
      "storage",
      "outbound",
    ]);
  });

  it("rewrites case studies in plain language with short, scannable sections", () => {
    for (const project of PROJECTS) {
      const sections = project.caseStudy?.sections || [];
      assert.ok(project.caseStudy?.lead?.trim().length > 80);
      assert.deepEqual(
        sections.map((section) => section.id),
        ["problem", "decisions", "build", "edge-cases", "results"]
      );

      for (const section of sections) {
        assert.ok(section.title.trim().length > 3);
      }

      const [problem, decisions, build, edgeCases, results] = sections;
      assert.ok(problem.paragraphs.length >= 2);
      for (const paragraph of problem.paragraphs) {
        assert.ok(paragraph.trim().length > 60);
      }

      assert.ok(decisions.decisions.length >= 5, "case study needs key decisions");
      for (const decision of decisions.decisions) {
        assert.ok(decision.title.trim().length > 10);
        assert.ok(decision.tradeoff.trim().length > 5);
        assert.ok(decision.body.trim().length > 80);
      }

      for (const section of [build, edgeCases, results]) {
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
    assert.ok(!serialized.includes("/src/"));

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

describe("v1 stays on shared project data and renderers", () => {
  it("v1 components import the shared project module", () => {
    const source = readRepoFile("src/components/Projects.jsx");
    assert.ok(
      source.includes('from "../data/projects"') ||
        source.includes("from '../data/projects'"),
      "src/components/Projects.jsx should consume ../data/projects"
    );
  });

  it("removes legacy hardcoded project copy from v1", () => {
    const files = [
      "src/components/Projects.jsx",
      "src/components/ProjectCard.jsx",
    ];

    for (const file of files) {
      const source = readRepoFile(file).toLowerCase();
      assert.ok(!source.includes("kirimkarya"), `${file} still has legacy project copy`);
      assert.ok(!source.includes("single-port"), `${file} still has legacy project copy`);
    }
  });

  it("uses the shared gallery, custom architecture diagram, and case-study renderers in v1", () => {
    const projectCard = readRepoFile("src/components/ProjectCard.jsx");

    assert.match(projectCard, /ScreenshotGallery/);
    assert.match(projectCard, /ProjectCaseStudy/);
    assert.match(projectCard, /ArchitectureDiagram/);
    assert.doesNotMatch(projectCard, /MermaidDiagram/);
    assert.match(projectCard, /screenshots/);
    assert.match(projectCard, /caseStudy/);
    assert.match(projectCard, /coverSrc/);
    assert.match(projectCard, /demoLabel/);
  });

  it("restores the original centered modal geometry with the banner on top", () => {
    const projectCard = readRepoFile("src/components/ProjectCard.jsx");

    assert.match(projectCard, /createPortal/);
    assert.match(projectCard, /fixed inset-0 z-\[100\] flex items-center justify-center/);
    assert.match(projectCard, /max-w-3xl/);
    assert.match(projectCard, /max-h-\[85vh\]/);
    assert.match(projectCard, /overflow-y-auto/);
    assert.match(projectCard, /rounded-xl/);
    assert.match(projectCard, /aria-label="Close project details"/);
    assert.match(projectCard, /data-project-modal-scroll/);
    assert.match(projectCard, /h-32/);
    assert.match(projectCard, /md:h-44/);
    assert.match(projectCard, /object-cover/);
    assert.match(projectCard, /objectPosition/);
    assert.match(projectCard, /-mt-10/);
    assert.match(projectCard, /md:-mt-12/);

    assert.doesNotMatch(projectCard, /h-\[100dvh\]/);
    assert.doesNotMatch(projectCard, /sticky top-0/);
    assert.doesNotMatch(projectCard, /max-w-\[1180px\]/);
    assert.doesNotMatch(projectCard, /max-w-5xl/);
  });

  it("renders a single identity block above the tabs and only the active tab content", () => {
    const projectCard = readRepoFile("src/components/ProjectCard.jsx");

    const bannerIndex = projectCard.indexOf("Header Cover Layer");
    const identityIndex = projectCard.indexOf("Project identity");
    const propertiesIndex = projectCard.indexOf("Properties Area");
    const tabsIndex = projectCard.indexOf("data-project-tabs");
    const overviewIndex = projectCard.indexOf('activeTab === "overview" &&');
    const screenshotsIndex = projectCard.indexOf('activeTab === "screenshots" &&');
    const architectureIndex = projectCard.indexOf('activeTab === "architecture" &&');
    const caseStudyIndex = projectCard.indexOf('activeTab === "caseStudy" &&');

    assert.ok(bannerIndex > -1 && identityIndex > bannerIndex);
    assert.ok(propertiesIndex > identityIndex);
    assert.ok(tabsIndex > propertiesIndex);
    for (const index of [
      overviewIndex,
      screenshotsIndex,
      architectureIndex,
      caseStudyIndex,
    ]) {
      assert.ok(index > tabsIndex);
    }

    assert.equal((projectCard.match(/<ScreenshotGallery/g) || []).length, 1);
    assert.equal((projectCard.match(/<ArchitectureDiagram/g) || []).length, 1);
    assert.equal((projectCard.match(/<ProjectCaseStudy/g) || []).length, 1);
    assert.match(projectCard, /project\.overview\.map/);
    assert.doesNotMatch(projectCard, /project\.description/);
  });

  it("builds a draggable, swipeable gallery and a swipeable lightbox", () => {
    const gallery = readRepoFile("src/components/ScreenshotGallery.jsx");

    assert.match(gallery, /scrollSnapType/);
    assert.match(gallery, /snap-center/);
    assert.match(gallery, /touch-pan-x/);
    assert.match(gallery, /cursor-grab/);
    assert.match(gallery, /onPointerDown/);
    assert.match(gallery, /onPointerMove/);
    assert.match(gallery, /aria-label="Previous screenshot"/);
    assert.match(gallery, /aria-label="Next screenshot"/);
    assert.match(gallery, /createPortal/);
    assert.match(gallery, /data-screenshot-lightbox/);
    assert.match(gallery, /ArrowLeft/);
    assert.match(gallery, /ArrowRight/);
    assert.match(gallery, /Escape/);
    assert.match(gallery, /aria-label="Previous image"/);
    assert.match(gallery, /aria-label="Next image"/);

    const carouselIndex = gallery.indexOf('aria-roledescription="carousel"');
    const noteIndex = gallery.indexOf("{note &&");
    assert.ok(carouselIndex > -1 && noteIndex > carouselIndex);
    assert.doesNotMatch(
      gallery,
      /mb-3 rounded-lg border border-border\/60 bg-secondary\/30/
    );
  });

  it("lets overview, system flow, and case-study text fill the modal column", () => {
    for (const file of [
      "src/components/ProjectCard.jsx",
      "src/components/ProjectCaseStudy.jsx",
      "src/components/ArchitectureDiagram.jsx",
    ]) {
      const source = readRepoFile(file);
      assert.doesNotMatch(source, /max-w-\[(?:68|70|72)ch\]/, `${file} has a narrow text cap`);
    }
  });

  it("lays out the architecture diagram for the narrower restored modal", () => {
    const diagram = readRepoFile("src/components/ArchitectureDiagram.jsx");

    assert.doesNotMatch(diagram, /lg:grid-cols-4/);
    assert.doesNotMatch(diagram, /lg:grid-cols-5/);
    assert.match(diagram, /grid-cols-1 min-\[420px\]:grid-cols-2/);
    assert.match(diagram, /grid-cols-1 sm:grid-cols-2/);
  });

  it("renders the themed custom architecture diagram without Mermaid", () => {
    const diagram = readRepoFile("src/components/ArchitectureDiagram.jsx");

    assert.doesNotMatch(diagram, /mermaid/i);
    assert.match(diagram, /layers/);
    assert.match(diagram, /links/);
    assert.match(diagram, /steps/);
    assert.match(diagram, /bg-background/);
    assert.match(diagram, /text-foreground/);
    assert.match(diagram, /border-border/);
    assert.match(diagram, /min-w-0/);
    assert.match(diagram, /animate-flow-fade-up/);
    assert.match(diagram, /animate-flow-dot/);
    assert.match(diagram, /data-architecture-flow-dot="true"/);
  });

  it("keeps the v2 Mermaid renderer intact for the v2 dashboard", () => {
    const mermaid = readRepoFile("src/components/MermaidDiagram.jsx");
    assert.match(mermaid, /mermaid/i);
    const v2Tile = readRepoFile("src/v2/components/ArchitectureTile.jsx");
    assert.match(v2Tile, /MermaidDiagram/);
  });

  it("keeps the v2 projects tile synced with the shared project data", () => {
    const v2Tile = readRepoFile("src/v2/components/ProjectsTile.jsx");

    assert.match(v2Tile, /from "\.\.\/\.\.\/data\/projects"/);
    assert.match(v2Tile, /PROJECTS\.map/);
    assert.match(v2Tile, /project\.demoUrl/);
    assert.match(v2Tile, /project\.demoLabel/);
    assert.match(v2Tile, /project\.githubUrl/);
    assert.doesNotMatch(v2Tile, /pos-kasir/);
    assert.doesNotMatch(v2Tile, /kasir\.agprastyo\.com/);
  });

  it("keeps mobile utility controls in flow over the cover instead of fixed over page text", () => {
    const layout = readRepoFile("src/components/Layout.jsx");

    assert.match(layout, /absolute top-4 right-4 md:fixed md:top-6 md:right-12/);
  });

  it("keeps project modal cover controls legible over cover art on mobile", () => {
    const projectCard = readRepoFile("src/components/ProjectCard.jsx");

    assert.match(projectCard, /bg-gradient-to-b from-background\/80/);
    assert.match(projectCard, /bg-background\/95/);
  });

  it("keeps the home cover full-bleed edge-to-edge while centering the content column", () => {
    const layout = readRepoFile("src/components/Layout.jsx");
    const home = readRepoFile("src/components/Home.jsx");

    assert.doesNotMatch(layout, /max-w-4xl/);
    assert.match(layout, /w-full min-h-full/);

    const coverIndex = home.indexOf("Notion Cover Header");
    const contentIndex = home.indexOf("Content Container");
    assert.ok(coverIndex > -1 && contentIndex > coverIndex);
    assert.match(home, /max-w-4xl w-full mx-auto/);
    assert.ok(
      home.indexOf("max-w-4xl") > coverIndex,
      "the cover header must not sit inside the max-w-4xl content wrapper"
    );
  });

  it("removes numbered // section labels and centers the v1 content", () => {
    const home = readRepoFile("src/components/Home.jsx");
    assert.doesNotMatch(home, /\/\/\s*0[123]\s*(about|projects|contact)/i);
    assert.doesNotMatch(home, /"\/\/ 0[123]/);
    assert.match(home, /max-w-4xl/);
  });

  it("keeps the hero title safely bounded and wrapping at every viewport and font", () => {
    const home = readRepoFile("src/components/Home.jsx");

    assert.match(home, /<h1 className="[^"]*w-fit max-w-full[^"]*break-words[^"]*text-balance[^"]*leading-\[1\.1\][^"]*"/);
    assert.match(home, /text-\[length:var\(--density-text-h1\)\] md:text-\[length:var\(--density-text-h1-md\)\]/);
  });

  it("keeps desktop hero text below the cover edge while the avatar overlaps it", () => {
    const home = readRepoFile("src/components/Home.jsx");

    assert.match(home, /relative mt-\[var\(--density-hero-pull\)\] md:mt-0/);
    assert.match(home, /flex flex-col-reverse md:flex-row md:justify-between md:items-start/);
    assert.match(home, /<div className="min-w-0 flex-1 md:pt-\[var\(--density-space-8\)\]">/);
    assert.match(home, /md:mt-\[var\(--density-hero-pull-md\)\][^"]*rounded-full/);
  });

  it("renders an accessible footer with accurate navigation and social links", () => {
    const layout = readRepoFile("src/components/Layout.jsx");
    const footer = readRepoFile("src/components/Footer.jsx");

    assert.match(layout, /id="top"/);
    assert.match(layout, /import Footer from "\.\/Footer"/);
    assert.ok(
      layout.indexOf("<Footer />") > layout.indexOf("</main>"),
      "the footer must render after the main landmark"
    );

    assert.match(footer, /<footer[\s\S]*data-site-footer="true"/);
    assert.match(footer, /aria-label="Footer navigation"/);
    assert.match(footer, /href="#top"/);
    assert.match(footer, /href: "#about"/);
    assert.match(footer, /href: "#projects"/);
    assert.match(footer, /href: "#contact"/);
    assert.match(footer, /href: "https:\/\/github\.com\/agpprastyo"/);
    assert.match(footer, /href: "https:\/\/linkedin\.com\/in\/agprastyo"/);
    assert.match(footer, /href: "mailto:me@agprastyo\.com"/);
    assert.match(footer, /target: "_blank", rel: "noreferrer"/);
    assert.match(footer, /max-w-4xl/);
  });

  it("renders the resume split button with a primary download and an accessible menu", () => {
    const about = readRepoFile("src/components/About.jsx");
    assert.doesNotMatch(about, /View Resume/);
    assert.match(about, /Download Resume/);
    assert.match(about, /View in browser/);
    assert.match(about, /\/api\/resume/);
    assert.match(about, /download=\{resumeFilename\}/);
    assert.match(
      about,
      /https:\/\/assets\.agprastyo\.com\/Agung_Prasetyo_Backend_Engineer_Resume\.pdf/
    );
    assert.match(about, /aria-haspopup="menu"/);
    assert.match(about, /aria-expanded=\{isResumeMenuOpen\}/);
    assert.match(about, /aria-controls="resume-options-menu"/);
    assert.match(about, /role="menu"/);
    assert.match(about, /role="menuitem"/);
    assert.match(about, /target="_blank"/);
    assert.match(about, /rel="noopener noreferrer"/);
    assert.match(about, /'ArrowDown'/);
    assert.match(about, /'Escape'/);
    assert.match(about, /document\.addEventListener\('pointerdown'/);
  });
});
