const ASSET_BASE = "https://assets.agprastyo.com/projects";

export const PROJECTS = [
    {
        id: "lokakas",
        name: "LokaKas",
        subtitle: "Serverless Point of Sales System",
        title: "LokaKas - Serverless Point of Sales System | Personal Project",
        date: "June 2025 - Present",
        category: "TypeScript",
        iconType: "store",
        badge: "Cloudflare · Hono",
        accent: "bg-[#38bdf8]",
        tagColor: "border-[#38bdf8] text-[#38bdf8]",
        summary:
            "Serverless POS platform on Cloudflare Edge (Workers, D1, KV, R2, Durable Objects) with Better Auth RBAC, Midtrans QRIS payments, offline cash outbox, and real-time multi-cashier sync.",
        stack: [
            "Cloudflare Workers (Hono)",
            "React 19",
            "D1",
            "KV",
            "R2",
            "Durable Objects",
            "Better Auth"
        ],
        githubUrl: "https://github.com/agpprastyo/POS-kasir",
        demoUrl: "https://kasir.agprastyo.com",
        demoLabel: "Live Demo",
        overview: [
            "Architected a serverless POS platform on **Cloudflare Edge** (**Workers, D1, KV, R2, Pages**) with **Better Auth RBAC**, multi-variant inventory, shift reconciliation, and **Midtrans QRIS** payments.",
            "Implemented **real-time multi-cashier order sync** via **Cloudflare Durable Objects (OrderSyncDO)** with WebSocket Hibernation, **ESC/POS** receipt printing, an IndexedDB cash-only offline outbox, and encrypted R2 backups."
        ],
        highlights: [
            "Cloudflare Workers (Hono) + D1/KV/R2 with Better Auth RBAC and workspace scoping",
            "Real-time multi-cashier order sync via OrderSyncDO WebSocket Hibernation",
            "Midtrans QRIS webhook verification + D1 transactional stock guards",
            "Cash-only IndexedDB offline outbox + encrypted AES-256-GCM R2 backups"
        ],
        cover: {
            src: `${ASSET_BASE}/lokakas/landing.png`,
            alt: "LokaKas landing page with a headline, interactive product keypad, and 58 mm receipt preview",
            position: "center top"
        },
        screenshots: [
            {
                src: `${ASSET_BASE}/lokakas/landing.png`,
                alt: "LokaKas landing page with hero headline, interactive product keypad demo, and 58 mm receipt preview",
                caption:
                    "Landing page — edge POS pitch with an interactive product keypad demo and a simulated 58 mm receipt."
            },
            {
                src: `${ASSET_BASE}/lokakas/pos-cashier.png`,
                alt: "LokaKas cashier workspace with product grid, category filters, search, and current order cart",
                caption:
                    "Cashier workspace — product search, category filters, cart quantities, and checkout actions."
            },
            {
                src: `${ASSET_BASE}/lokakas/dashboard.png`,
                alt: "LokaKas admin dashboard with sales summary cards and a 30-day sales trend chart",
                caption:
                    "Admin dashboard from the v0.5.0 preview build — the sales figures shown are seeded demo data, not production metrics."
            }
        ],
        screenshotNote:
            "Captured from the v0.5.0 preview/demo build. The sidebar and dashboard are still in progress, and the dashboard figures are seeded demo data rather than production numbers.",
        architecture: {
            name: "Cloudflare Edge: Workers + D1/KV/R2 + OrderSyncDO",
            description:
                "A React SPA talks to a Hono API on Cloudflare Workers. Better Auth checks workspace roles, D1/KV/R2 hold relational data, cache, and files, and OrderSyncDO pushes order updates to connected screens over WebSockets. Midtrans QRIS callbacks return to the same Worker after signature checks.",
            layers: [
                {
                    id: "client",
                    title: "Client / POS device",
                    icon: "monitor",
                    nodes: [
                        { title: "Cashier SPA", detail: "React 19 · TanStack · Vite" },
                        { title: "Offline outbox", detail: "IndexedDB · cash only · 50 entries / 23 h" },
                        { title: "ESC/POS printer", detail: "58 mm · 32 col · network or Web Bluetooth" }
                    ]
                },
                {
                    id: "workers",
                    title: "Cloudflare Workers",
                    icon: "cloud",
                    nodes: [
                        { title: "Hono API", detail: "Zod validation · Drizzle" },
                        { title: "Better Auth RBAC", detail: "Cookie + signed Bearer · workspace scope" },
                        { title: "OrderSyncDO", detail: "Durable Object per workspace · WebSocket Hibernation" },
                        { title: "Cron trigger", detail: "Encrypted backups · shift close · cleanup" }
                    ]
                },
                {
                    id: "storage",
                    title: "Storage & payments",
                    icon: "database",
                    nodes: [
                        { title: "D1", detail: "SQLite relational · idempotency ledger" },
                        { title: "KV", detail: "Cache and lightweight state" },
                        { title: "R2", detail: "Workspace assets · encrypted backups" },
                        { title: "Midtrans QRIS", detail: "Snap charge · SHA-512 webhook" }
                    ]
                }
            ],
            links: [
                { label: "HTTPS + JSON · WebSocket sync" },
                { label: "SQL / cache / objects + verified callbacks" }
            ],
            steps: [
                "Cashier SPA, offline outbox, and ESC/POS printer",
                "Cloudflare Workers (Hono) with Better Auth RBAC",
                "D1 / KV / R2 plus OrderSyncDO realtime sync",
                "Midtrans QRIS webhook and receipt printing"
            ]
        },
        caseStudy: {
            lead:
                "LokaKas is a point-of-sale system for small shops. I wanted one person to be able to run it without servers, while still making real-money payments, flaky shop networks, and multiple cashiers safe.",
            sections: [
                {
                    id: "problem",
                    title: "The problem",
                    paragraphs: [
                        "A small shop needs fast checkout, a receipt printer, and a dashboard the owner can actually use. The hard parts are not the screens. They are what happens when the network drops mid-order, a cashier taps twice, or a payment callback arrives late.",
                        "I also wanted a small deployment footprint. A solo developer should not need to patch a server, manage a Postgres cluster, and run a separate message queue just to sell snacks."
                    ]
                },
                {
                    id: "decisions",
                    title: "Key decisions",
                    intro:
                        "Five choices shaped the system. Each one buys simplicity somewhere and adds a cost somewhere else.",
                    decisions: [
                        {
                            title: "Cloudflare Workers instead of a Node server",
                            tradeoff: "Tied to Cloudflare & D1",
                            body:
                                "Hono handlers, Zod validation, and Drizzle run on Workers next to D1, KV, and R2. There is one deploy and no server to patch. The cost is that storage follows D1's SQLite rules, so I keep data access behind small helpers."
                        },
                        {
                            title: "One Durable Object per workspace for live orders",
                            tradeoff: "One coordinator per workspace",
                            body:
                                "Each workspace gets its own `OrderSyncDO` via `orderSyncName(workspaceId)`. It broadcasts order events to connected cashier and kitchen screens over WebSockets. WebSocket Hibernation with ping/pong keeps idle terminals from holding CPU. It works well for one shop, but it is not a global broadcast room."
                        },
                        {
                            title: "Idempotency ledger in D1, not Redis",
                            tradeoff: "Extra writes & cleanup",
                            body:
                                "Checkout and payment keys are claimed atomically in D1 per `(user_id, route, key)`. A retry gets the saved response. A different body with the same key returns `422`. Stale in-progress claims can be taken over after 60 seconds, and keys expire after 24 hours. The cost is more D1 writes and cleanup, but no extra datastore."
                        },
                        {
                            title: "Offline queue only for cash sales",
                            tradeoff: "QRIS, promos & shifts stay online",
                            body:
                                "The IndexedDB outbox holds up to 50 cash orders for 23 hours. QRIS, promos, and shift start/end need the server because a device cannot prove payment or price validity. Existing conflicts are kept for a manager instead of being discarded, and pending entries block logout and shift close."
                        },
                        {
                            title: "Encrypted R2 backups with a passphrase that fails closed",
                            tradeoff: "Operator holds the secret",
                            body:
                                "Scheduled dumps are gzipped and encrypted with AES-256-GCM using an `LKB1` header as AAD. PBKDF2-HMAC-SHA256 runs 6 rounds of 100,000 iterations (600,000 total, within the Workers 100,000-per-call cap). A missing or short passphrase aborts the dump instead of writing plaintext, and dumps over 100 MB are rejected."
                        }
                    ]
                },
                {
                    id: "build",
                    title: "How it's built",
                    intro:
                        "The app is a React SPA backed by a small set of Workers routes and Cloudflare primitives.",
                    bullets: [
                        {
                            label: "Frontend",
                            text:
                                "React 19, Vite, TanStack Router/Query, and Tailwind 4. A service worker precaches the offline shell, but API and non-GET requests are never cached."
                        },
                        {
                            label: "API & auth",
                            text:
                                "Hono on Workers with Zod-validated routes and Drizzle over D1. Better Auth sessions use httpOnly cookies on the web and signed Bearer tokens for native clients (`requireSignature: true`). Workspace membership and permissions are read fresh on each request."
                        },
                        {
                            label: "Payments & printing",
                            text:
                                "Midtrans Snap handles QRIS. The webhook verifies the SHA-512 signature in constant time, checks gross amount and transaction status, and does not guess a workspace if order numbers collide. Receipts are built for 58 mm / 32-column ESC/POS and sent over a network printer or Web Bluetooth."
                        },
                        {
                            label: "Realtime & storage",
                            text:
                                "OrderSyncDO broadcasts order events to connected screens. R2 stores workspace assets under `workspaces/<id>/...` and encrypted backups under `backups/`. KV holds cache and small state."
                        },
                        {
                            label: "Scheduled work",
                            text:
                                "One daily cron at `0 19 * * *` UTC (02:00 WIB) runs backups, closes shifts open longer than 12 hours, and deletes idempotency keys older than 24 hours as separate steps. A failing step does not skip the others. Daily backups are kept 7, weekly 4, monthly 12."
                        },
                        {
                            label: "Deploy & safety",
                            text:
                                "Wrangler configs define routes, crons, D1, KV, rate-limit bindings, and R2. Small idempotent scripts cover the rest, and `docs/infrastructure.md` records what Wrangler owns versus what stays manual. Tests cover the API and web packages before release."
                        }
                    ]
                },
                {
                    id: "edge-cases",
                    title: "Failure cases & security",
                    intro:
                        "Most of the work went into the paths that only happen when something goes wrong.",
                    bullets: [
                        {
                            label: "Concurrent stock changes",
                            text:
                                "Order, items, and stock history are written in one D1 batch. Handler checks plus a database trigger (`products.stock < 0`) abort the whole batch, so partial stock writes cannot leak."
                        },
                        {
                            label: "Payment callbacks",
                            text:
                                "The public webhook checks the SHA-512 signature, gross amount, and status. Paid events reach OrderSyncDO through `waitUntil`, so the callback response is not held up."
                        },
                        {
                            label: "Retries & duplicate taps",
                            text:
                                "Idempotency replays a stored success, rejects a body mismatch with `422`, and releases claims on non-2xx responses. Keys expire after 24 hours via cron and inline takeover."
                        },
                        {
                            label: "Offline sync",
                            text:
                                "The outbox verifies connectivity with a lightweight GET instead of trusting `navigator.onLine`. It compares the server net total with the local snapshot and raises a price-changed conflict rather than auto-paying."
                        },
                        {
                            label: "Login & sessions",
                            text:
                                "Login is rate-limited to 10 attempts per 60 seconds per IP through a Workers binding, and the limiter fails open if its binding is unavailable. When Turnstile is configured, missing or failed checks return 403. Raw database session tokens are rejected; signed Bearer tokens are required for native clients, and Google sign-in validates signature, audience, issuer, expiry, and verified email."
                        },
                        {
                            label: "Backup & asset boundaries",
                            text:
                                "R2 keys under `backups/` are never served by asset endpoints and return 404. A missing or short backup passphrase fails closed, and the `LKB1` header is authenticated as GCM AAD, so edited PBKDF2 parameters fail decryption."
                        }
                    ]
                },
                {
                    id: "results",
                    title: "Results & lessons",
                    intro:
                        "This is a personal project, so the result is a set of working trade-offs rather than production traffic numbers.",
                    bullets: [
                        {
                            label: "What works",
                            text:
                                "One deploy covers the UI, API, scheduled jobs, and storage. Cash sales keep working during short network drops, and retries are safe by default."
                        },
                        {
                            label: "What stays bounded",
                            text:
                                "D1's SQLite semantics and one Durable Object per workspace limit write throughput. Offline mode is cash-only on purpose. Backups are capped at 100 MB uncompressed, and there is no distributed tracing or APM yet."
                        },
                        {
                            label: "Migration quirk",
                            text:
                                "Remote D1 rejects `ADD COLUMN ... REFERENCES` with a non-NULL default in this schema spot, so workspace ownership there is enforced by indexes and application checks, documented in the schema."
                        },
                        {
                            label: "What I'd improve next",
                            text:
                                "Add real observability around callback failures and backup runs, and finish the preview dashboard that is still shown with seeded demo data."
                        }
                    ]
                }
            ]
        }
    },
    {
        id: "kinetiq",
        name: "Kinetiq",
        subtitle: "Open-Source Event Telemetry & Product Analytics Engine",
        title: "Kinetiq - Open-Source Event Telemetry & Product Analytics Engine",
        date: "2026 - Present",
        category: "Go",
        iconType: "layers",
        badge: "Go · Fiber",
        accent: "bg-[#f43f5e]",
        tagColor: "border-[#f43f5e] text-[#f43f5e]",
        summary:
            "Self-hosted event ingestion and telemetry platform in Go (Fiber) with Redis Streams queueing, PostgreSQL/TimescaleDB storage, and a multi-tenant SvelteKit 5 dashboard.",
        stack: [
            "Go (Fiber)",
            "PostgreSQL/TimescaleDB",
            "Redis Streams",
            "SvelteKit 5",
            "Better Auth",
            "Docker"
        ],
        githubUrl: "https://github.com/agpprastyo/kinetiq",
        demoUrl: "https://kinetiq.agprastyo.com",
        demoLabel: "Visit site",
        overview: [
            "Built a high-throughput event telemetry and product analytics engine in **Go (Fiber)**: authenticated ingestion validates batches and pipelines them into **Redis Streams**, while a consumer-group batch worker persists to **PostgreSQL / TimescaleDB**.",
            "Engineered a multi-tenant **SvelteKit (Svelte 5)** dashboard with funnels, retention, live event feeds, project-scoped API keys, rate limiting, and **alert delivery with HMAC-signed custom webhooks**."
        ],
        highlights: [
            "Go Fiber ingestion with project API keys, atomic batch validation & Redis Lua rate limits",
            "Redis Streams consumer group (XREADGROUP) with retries, XAUTOCLAIM recovery & DLQ",
            "PostgreSQL/TimescaleDB with BRIN/B-tree/GIN indexes, dedupe, compression & 90-day sweeper",
            "SvelteKit 5 dashboard, live pubsub feed, SSRF-safe alert delivery + HMAC webhook signing"
        ],
        cover: {
            src: `${ASSET_BASE}/kinetiq/desktop-hero-light.png`,
            alt: "Kinetiq landing page in light theme with the hero headline, quickstart command, and an illustrative analytics dashboard preview",
            position: "center 24%"
        },
        screenshots: [
            {
                src: `${ASSET_BASE}/kinetiq/desktop-hero-light.png`,
                alt: "Kinetiq landing page in light theme with the hero headline, quickstart command, and an illustrative analytics dashboard preview",
                caption:
                    "Landing page in light theme — hero with quickstart command and an embedded product preview (illustrative UI, not a production workload)."
            },
            {
                src: `${ASSET_BASE}/kinetiq/desktop-hero-dark.png`,
                alt: "Kinetiq landing page in dark theme with hero headline and an illustrative analytics preview",
                caption:
                    "Landing page in dark theme — same hero and embedded product preview (illustrative UI, not a production workload)."
            },
            {
                src: `${ASSET_BASE}/kinetiq/card-dark-1440.png`,
                alt: "Kinetiq projects dashboard in grid card view with dark theme, active and archived badges, and history ranges",
                caption:
                    "Projects workspace — card view with active/archived states, history ranges, and view controls (demo workspace data)."
            },
            {
                src: `${ASSET_BASE}/kinetiq/list-dark-1440.png`,
                alt: "Kinetiq projects dashboard in compact list view with dark theme",
                caption:
                    "Projects workspace — compact list view for scanning many projects and switching layout modes (demo workspace data)."
            }
        ],
        screenshotNote:
            "Captured in both themes with demo workspace/project data. Figures in the landing-page preview are illustrative, not production measurements.",
        architecture: {
            name: "Go Fiber + Redis Streams + PostgreSQL/TimescaleDB",
            description:
                "Clients send events with a project API key. The Go Fiber API validates them, adds them to Redis Streams, and returns 202. A consumer worker batches them into PostgreSQL/TimescaleDB, while the SvelteKit dashboard and alert hooks read from the stored data.",
            layers: [
                {
                    id: "clients",
                    title: "Client / SDK",
                    icon: "monitor",
                    nodes: [
                        { title: "Client SDK / HTTP", detail: "Single events and batches" },
                        { title: "Project API key", detail: "tlk_live_ / tlk_test_ / legacy sp_live_" }
                    ]
                },
                {
                    id: "ingest",
                    title: "Go Fiber ingestion",
                    icon: "server",
                    nodes: [
                        { title: "Ingest API", detail: "Atomic validation · returns 202 Accepted" },
                        { title: "Per-project rate limit", detail: "Redis Lua · default 500 events/s" },
                        { title: "Chunked XADD", detail: "≤250 events per pipeline" }
                    ]
                },
                {
                    id: "stream",
                    title: "Redis Streams & worker",
                    icon: "layers",
                    nodes: [
                        { title: "events:stream", detail: "Consumer group kinetiq-workers · XREADGROUP" },
                        { title: "Batch consumer", detail: "Default 100 events · commit, then XACK" },
                        { title: "Pending recovery", detail: "XAUTOCLAIM after 30 s idle" },
                        { title: "event_dead_letters", detail: "DLQ after 5 retries or bad payload" }
                    ]
                },
                {
                    id: "storage",
                    title: "PostgreSQL / TimescaleDB",
                    icon: "database",
                    nodes: [
                        { title: "events + persons", detail: "BRIN / B-tree / GIN indexes" },
                        { title: "Idempotent insert", detail: "Unique (project_id, event_id)" },
                        { title: "Retention sweeper", detail: "Hourly · 90 days default" },
                        { title: "TimescaleDB optional", detail: "30-day compression policy" }
                    ]
                },
                {
                    id: "outbound",
                    title: "Dashboard & outbound",
                    icon: "chart",
                    nodes: [
                        { title: "SvelteKit 5 dashboard", detail: "Funnels · retention · live feed" },
                        { title: "Alerts & webhooks", detail: "Slack · Discord · Telegram · SMTP" },
                        { title: "Safe outbound HTTP", detail: "Optional HMAC · SSRF-safe client" }
                    ]
                }
            ],
            links: [
                { label: "HTTPS + API key" },
                { label: "XADD / XREADGROUP" },
                { label: "Persist + dedupe" },
                { label: "Read models + async alerts" }
            ],
            steps: [
                "SDK or client sends events with a project API key",
                "Go Fiber validates the batch and adds it to Redis Streams",
                "Consumer group worker batches and persists to PostgreSQL",
                "Retention keeps data bounded; dashboard and alerts read stored events"
            ]
        },
        caseStudy: {
            lead:
                "Kinetiq is a self-hosted event telemetry and product analytics engine. I wanted teams to keep their own event data without paying per event, and to accept spikes without making the ingest request wait on database writes.",
            sections: [
                {
                    id: "problem",
                    title: "The problem",
                    paragraphs: [
                        "Product analytics usually means sending every click and screen view to a third-party cloud. That is easy to start, but costs grow with volume and the data lives somewhere else.",
                        "A self-hosted alternative has to handle bursty traffic, duplicate retries, and bad payloads without losing events or blocking the ingestion API. It also has to be small enough to run on one Docker Compose stack, or even a single Go binary."
                    ]
                },
                {
                    id: "decisions",
                    title: "Key decisions",
                    intro:
                        "The design separates accepting an event from storing it. These are the choices behind that split.",
                    decisions: [
                        {
                            title: "Redis Streams as the buffer, not a database write",
                            tradeoff: "Eventual consistency & Redis ops",
                            body:
                                "Ingest authenticates the request, validates the batch, and pipelines `XADD` in chunks of at most 250 events before returning `202 Accepted`. Workers read with `XREADGROUP` under the consumer group `kinetiq-workers` and `XACK` only after the commit. Dashboards show worker progress rather than an instant write, but a traffic spike does not lock up the API."
                        },
                        {
                            title: "Plain PostgreSQL first, TimescaleDB optional",
                            tradeoff: "Portable schema vs extension features",
                            body:
                                "The core tables are ordinary PostgreSQL: `events`, `persons`, `event_dead_letters`, and others. They use BRIN on `occurred_at`, B-tree and GIN indexes for lookups, and a unique `(project_id, event_id)` key for idempotent inserts. TimescaleDB compression and its 30-day policy run only when the extension is installed. That keeps plain Postgres viable, at the cost of not relying on Timescale features everywhere."
                        },
                        {
                            title: "At-least-once worker with retries and a dead letter table",
                            tradeoff: "Extra processing logic vs isolated failures",
                            body:
                                "Each message gets up to 5 persist attempts with exponential backoff (base 50 ms plus jitter). Poison payloads or exhausted retries go to `event_dead_letters` and are acked so they cannot block the stream. Pending entries idle for more than 30 seconds are reclaimed with `XAUTOCLAIM` every 30 seconds. Duplicate inserts use `ON CONFLICT (project_id, event_id) DO NOTHING`."
                        },
                        {
                            title: "Single-binary Go-native mode as an ADR, not a rewrite",
                            tradeoff: "Fewer parts vs scale-out",
                            body:
                                "ADR-001 records a direction: embed the SvelteKit UI with `go:embed`, replace the Better Auth/Bun sidecar with Go auth that keeps the Better Auth schema, and make Redis optional with in-memory fallbacks plus a durable DiskWAL. The ADR is still marked Proposed in the repo, though the core pieces exist in code. Multi-replica installs can keep Redis and separate workers; single-process mode trades horizontal scale for fewer moving parts."
                        },
                        {
                            title: "Rate limits fail open; API keys fail closed",
                            tradeoff: "Protect telemetry during Redis blips",
                            body:
                                "Per-project fixed-window limits default to 500 events/s and run as a Redis Lua script. If Redis errors, the limiter allows the batch so a cache blip does not drop customer telemetry. API keys (`tlk_live_`, `tlk_test_`, legacy `sp_live_`) use a 10-minute prefix cache and SHA-256 constant-time compare. A partial unique index allows one active key per project, and bad-key attempts are limited to 20/min per IP."
                        },
                        {
                            title: "SSRF-safe outbound webhooks and alerts",
                            tradeoff: "Blocks some internal endpoints",
                            body:
                                "Outbound HTTP uses a safe client that rejects non-http(s) schemes, redirects, and loopback/private/link-local/CGNAT/metadata IPs at dial time, so DNS rebinding cannot bypass the check. Alerts support Slack, Discord, Telegram, SMTP, and custom webhooks. Custom payloads can be signed with HMAC-SHA256 in `X-Kinetiq-Signature`. The webhook package also has timestamped `timestamp.payload` signing (`X-Kinetiq-Timestamp`), 5 delivery attempts, and a circuit-breaker primitive, but those package helpers are not all wired into the runtime request path yet."
                        }
                    ]
                },
                {
                    id: "build",
                    title: "How it's built",
                    intro:
                        "The stack is a Go API and worker, Redis Streams, PostgreSQL, and a SvelteKit dashboard, wired together with Docker Compose or a single-binary mode.",
                    bullets: [
                        {
                            label: "Ingestion API",
                            text:
                                "Go Fiber v2 accepts single events or batches: 100 events by default, 16 KB properties per event, and a 256 KB request body cap. One invalid event rejects the whole batch with field-level details. `occurred_at` is clamped to [now − 90 days, now + 1 hour]; out-of-range values fall back to server receive time. Valid batches are enriched with user agent and GeoIP, chunked at ≤250 events per `XADD` pipeline, and answered with `202 Accepted`."
                        },
                        {
                            label: "Queue & worker",
                            text:
                                "Redis Streams `events:stream` with consumer group `kinetiq-workers`. Messages retry with jitter, malformed messages go straight to dead letter, pending entries idle over 30 seconds are recovered with `XAUTOCLAIM` every 30 seconds, and the stream is trimmed to roughly 500,000 entries."
                        },
                        {
                            label: "Storage",
                            text:
                                "PostgreSQL 16 and sqlc-generated queries, with BRIN/B-tree/GIN indexes, unique event dedupe, person resolution, an hourly retention sweeper defaulting to 90 days, and per-project retention controls via API/CLI. TimescaleDB compression is optional."
                        },
                        {
                            label: "Dashboard",
                            text:
                                "A SvelteKit 5 dashboard (Svelte 5) for projects, event analytics, funnels, retention, live event streams over pubsub, alerts, and team permissions. Workspace and project resources are scoped by membership and role, and retention writes require owner/admin."
                        },
                        {
                            label: "Alerts & webhooks",
                            text:
                                "Alert rules evaluate asynchronously after an event is persisted. The dispatcher sends Slack, Discord, Telegram, SMTP, or custom webhook payloads, with HMAC-SHA256 signing on custom webhooks when a secret is configured. SMTP secrets are stored encrypted and SMTP headers are sanitized."
                        },
                        {
                            label: "Operations",
                            text:
                                "Docker Compose runs TimescaleDB PG16, Redis 7, migrations, API/worker, and web with healthchecks. There are CLI maintenance commands such as `kinetiq retention preview|run`, optional single-binary mode with embedded UI and DiskWAL, OpenTelemetry OTLP hooks, health probes, and a `doctor` command."
                        }
                    ]
                },
                {
                    id: "edge-cases",
                    title: "Failure cases & security",
                    intro:
                        "Failures are expected: bad clients, clock skew, Redis hiccups, and stuck consumers all have a defined path.",
                    bullets: [
                        {
                            label: "Batch atomicity & limits",
                            text:
                                "One invalid event rejects the entire batch with `400` and per-event details. Batch size, property size, and the 256 KB body cap are checked before enqueue."
                        },
                        {
                            label: "Clock skew",
                            text:
                                "Client timestamps are clamped to [now − 90 days, now + 1 hour], with server receive time as the fallback."
                        },
                        {
                            label: "Queue failures",
                            text:
                                "If enqueue fails, ingestion returns `503` instead of silently accepting the batch. Rate-limiter backend errors fail open so telemetry is not dropped during a Redis hiccup."
                        },
                        {
                            label: "Poison messages & stuck consumers",
                            text:
                                "Malformed envelopes or missing data go to the dead letter table and are acked. Database persist failures retry 5 times, then dead letter. Pending entries idle over 30 seconds can be claimed by another consumer."
                        },
                        {
                            label: "Duplicate events",
                            text:
                                "The unique index on `(project_id, event_id)` plus `ON CONFLICT DO NOTHING` means client retries cannot double-count."
                        },
                        {
                            label: "Tenant boundaries & API keys",
                            text:
                                "Dashboard and API resources are scoped by project membership and role. Keys can be revoked via `revoked_at`; a partial unique index keeps one active key per project; the prefix cache lasts 10 minutes and invalid-key attempts are limited to 20/min per IP."
                        },
                        {
                            label: "Outbound safety",
                            text:
                                "The shared safe HTTP client rejects non-http(s) schemes, redirects, and unsafe resolved IPs at dial time. Alert destination URLs are validated with `IsSafeTargetURL`, and SMTP secrets are stored encrypted (`DecryptSecret`)."
                        }
                    ]
                },
                {
                    id: "results",
                    title: "Results & lessons",
                    intro:
                        "Kinetiq is an open-source project. These are the trade-offs and limits I am comfortable stating, without turning lab benchmarks into production claims.",
                    bullets: [
                        {
                            label: "What works",
                            text:
                                "Ingestion stays fast because database writes happen later in a worker. Retries are safe by design: dedupe on insert, recovery for pending entries, and a dead letter table keep bad messages from blocking the stream."
                        },
                        {
                            label: "Self-hosting stays small",
                            text:
                                "Postgres-first storage and optional TimescaleDB/Redis mean a small install can run with fewer services. Docker Compose covers the full stack when you need it."
                        },
                        {
                            label: "Honest limits",
                            text:
                                "The default worker loop is a single consumer process; scaling out means more consumers on Redis, not just more API replicas. When Redis is disabled, queueing uses in-memory/DiskWAL with single-process semantics. HMAC signatures authenticate payloads but do not encrypt them."
                        },
                        {
                            label: "Maturity notes",
                            text:
                                "ADR-001 is still Proposed. Some webhook package features (timestamp signing, retry/circuit-breaker helpers) exist in the package but are not all wired into runtime requests yet. The README benchmarks are lab/k6 measurements, not production numbers."
                        },
                        {
                            label: "What I'd measure next",
                            text:
                                "Worker lag, dead letter rate, and p95 ingest latency in a real deployment. The code has counters and structured logs; an end-to-end dashboard would make those numbers actionable."
                        }
                    ]
                }
            ]
        }
    }
];

export const getProject = (id) => PROJECTS.find((project) => project.id === id);
