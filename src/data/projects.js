const ASSET_BASE = "https://assets.agprastyo.com/projects";

const LOKAKAS_MERMAID = `flowchart TB
    subgraph Client["Client / POS Device"]
        direction LR
        SPA["Cashier SPA<br/>React 19 + TanStack"]
        OUTBOX[("Offline Outbox<br/>IndexedDB cash-only")]
        PRINTER["ESC/POS Printer<br/>Network / Web Bluetooth"]
    end

    subgraph Edge["Cloudflare Workers — Hono API"]
        direction LR
        API["Hono API<br/>Zod + Drizzle"]
        AUTH["Better Auth RBAC<br/>Cookie + Bearer sessions"]
        DO["OrderSyncDO<br/>Durable Objects · WebSocket Hibernation"]
        CRON["Cron Trigger<br/>Backups + cleanup"]
    end

    subgraph Data["Cloudflare Storage"]
        direction LR
        D1[("D1<br/>SQLite relational")]
        KV[("KV<br/>Cache + state")]
        R2[("R2<br/>Assets + encrypted backups")]
    end

    subgraph External["External Payments"]
        direction LR
        MIDTRANS["Midtrans QRIS<br/>Snap + webhook"]
    end

    SPA -->|"HTTPS / JSON"| API
    OUTBOX -.->|"Cash-only sync"| API
    API --> AUTH
    API --> D1
    API --> KV
    API --> R2
    API -->|"Broadcast order events"| DO
    DO <-->|"WebSocket sync"| SPA
    API <-->|"Create charge / SHA-512 webhook"| MIDTRANS
    SPA -->|"58 mm ESC/POS receipt"| PRINTER
    CRON -->|"Encrypted backup"| R2
    CRON -->|"Stale shifts + keys"| D1
`;

const KINETIQ_MERMAID = `flowchart TB
    subgraph Clients["Client / SDK"]
        direction LR
        SDK["Client SDK / HTTP<br/>Single + batch events"]
    end

    subgraph Ingest["Go Fiber Ingestion"]
        direction LR
        API["Ingest API<br/>API key auth + validation"]
        RL["Rate Limiter<br/>Redis Lua fixed window"]
    end

    subgraph Queue["Redis Streams"]
        direction LR
        STREAM[("events:stream<br/>XADD / XREADGROUP")]
        DLQ[("event_dead_letters<br/>DLQ")]
    end

    subgraph Worker["Batch Consumer Worker"]
        direction LR
        CONSUMER["Consumer Group<br/>kinetiq-workers"]
        RECOVER["Pending Recovery<br/>XAUTOCLAIM > 30s"]
    end

    subgraph Storage["PostgreSQL / TimescaleDB"]
        direction LR
        PG[("events + persons<br/>BRIN / B-tree / GIN")]
        SWEEP["Retention Sweeper<br/>90 days default"]
    end

    subgraph Outbound["Dashboard & Outbound"]
        direction LR
        UI["SvelteKit 5 Dashboard<br/>Funnels + Live SSE"]
        HOOKS["HMAC Webhooks<br/>Alerts + retries"]
    end

    SDK -->|"HTTPS + Bearer API key"| API
    API --> RL
    API -->|"Pipeline XADD, chunks <= 250"| STREAM
    STREAM -->|"XREADGROUP batch consume"| CONSUMER
    CONSUMER -->|"Persist + dedupe"| PG
    CONSUMER -->|"Retry 5x, then DLQ"| DLQ
    RECOVER -->|"Claim stalled pending"| CONSUMER
    PG -->|"Funnels, retention, live"| UI
    CONSUMER -->|"Async alert rules"| HOOKS
    SWEEP -->|"Purge expired events"| PG
`;

export const PROJECTS = [
    {
        id: "lokakas",
        name: "LokaKas",
        subtitle: "Serverless Point of Sales System",
        title: "LokaKas - Serverless Point of Sales System | Personal Project",
        date: "June 2025 - Present",
        category: "TypeScript",
        iconType: "store",
        badge: "CLOUDFLARE // HONO",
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
            name: "Cloudflare Edge: Hono Workers + D1/KV/R2 + OrderSyncDO",
            description:
                "A React 19 SPA talks to a Hono API on Cloudflare Workers. Better Auth enforces workspace-scoped RBAC, D1 stores relational data, KV/R2 handle cache and assets, OrderSyncDO pushes live order updates over hibernating WebSockets, and Midtrans QRIS reaches the same Worker through verified webhooks.",
            mermaid: LOKAKAS_MERMAID,
            steps: [
                "Cashier SPA / offline outbox / ESC/POS printer",
                "Cloudflare Workers (Hono) + Better Auth RBAC",
                "D1 / KV / R2 + OrderSyncDO realtime sync",
                "Midtrans QRIS webhook + receipt printing"
            ]
        },
        caseStudy: {
            lead:
                "LokaKas is a serverless point-of-sale system for small shops. The goal was to keep operations simple enough for a single developer: one SPA, edge-hosted API, no container fleet, while still handling real-money payment callbacks, concurrent cashiers, flaky shop networks, and recoverable backups.",
            sections: [
                {
                    id: "decisions",
                    title: "Architecture decisions & trade-offs",
                    intro:
                        "The stack is opinionated around Cloudflare's primitives so the project does not need a VM, Postgres instance, and separate queue for a small-shop workload. Each choice below has a deliberate cost.",
                    decisions: [
                        {
                            title: "Edge Workers + D1 instead of a Node server",
                            tradeoff: "Cloudflare coupling & SQLite limits",
                            body:
                                "Hono handlers, Zod validation, and Drizzle all run on Cloudflare Workers against D1, with R2/KV/Durable Objects in the same deploy. That removes server and database operations, but ties the data layer to D1's SQLite semantics and Cloudflare bindings. I kept bindings behind small helpers and documented the operational inventory so the cost stays visible."
                        },
                        {
                            title: "One Durable Object per workspace for order sync",
                            tradeoff: "Per-workspace serialization & less room to grow",
                            body:
                                "`OrderSyncDO` is addressed by workspace (`orderSyncName(workspaceId)`) and broadcasts order lifecycle events to connected cashier/kitchen terminals. It uses the Workers WebSocket Hibernation API (`acceptWebSocket` / `getWebSockets`) with ping/pong so idle connections do not pin CPU time. The trade-off is one coordination point per workspace; perfect for one shop, not a global broadcast room."
                        },
                        {
                            title: "Idempotency ledger in D1, not Redis",
                            tradeoff: "Extra D1 writes & cleanup vs one less dependency",
                            body:
                                "Checkout and payment keys are claimed atomically in D1 per `(user_id, route, key)`. Successful responses are stored for replay, body-hash mismatches return `422`, non-2xx claims are released for retry, and stale `in_progress` claims (>60 s) can be taken over. Keys expire after 24 h via cron and inline takeover. Retries stay safe across browsers and offline sync without operating Redis."
                        },
                        {
                            title: "Offline queue limited to cash sales",
                            tradeoff: "QRIS, promos, and shifts stay online-only",
                            body:
                                "The IndexedDB outbox (raw wrapper, not localStorage) accepts cash orders up to 50 entries or 23 h, then syncs through the normal `POST /orders` → pay-manual flow with idempotency keys. QRIS, promos, and start/end shift require the server because payment and price validity cannot be proven on-device. Conflicts are server-wins, rejected sales remain in a manager conflict list instead of disappearing, and pending/syncing entries block logout and shift close."
                        },
                        {
                            title: "Encrypted R2 backups with a fail-closed passphrase",
                            tradeoff: "Operator-held secret vs no plaintext fallback",
                            body:
                                "Scheduled SQL dumps are gzipped and encrypted with AES-256-GCM using an `LKB1` framed header as AAD: random salt/IV and PBKDF2-HMAC-SHA256 chained through 6 rounds of 100k iterations (600k total, under Workers' 100k-per-call cap). A missing or short `BACKUP_PASSPHRASE` aborts instead of writing plaintext; dumps over 100 MB are rejected; `session` and `verification` tables are schema-only. Backups live under R2 `backups/` and are excluded from public asset serving."
                        },
                        {
                            title: "Pragmatic scripts instead of Terraform/Pulumi",
                            tradeoff: "Less declarative drift detection",
                            body:
                                "Wrangler configs define Workers, routes, crons, D1, KV, rate-limit bindings, and R2; small idempotent scripts cover account-side resources. `docs/infrastructure.md` records what wrangler creates, what scripts own, and what stays manual. For a solo project, this trades full IaC tooling for fewer moving parts and tested scripts."
                        }
                    ]
                },
                {
                    id: "build",
                    title: "How it is built",
                    bullets: [
                        {
                            label: "Frontend",
                            text:
                                "React 19 + Vite + TanStack Router/Query + Tailwind 4 SPA with lazy routes; a service worker precaches the offline shell while API requests and non-GET calls are never cached."
                        },
                        {
                            label: "API",
                            text:
                                "Hono on Cloudflare Workers with Zod-validated routes and Drizzle over D1; workspace-scoped RBAC loads fresh membership and permissions per request."
                        },
                        {
                            label: "Auth",
                            text:
                                "Better Auth sessions (httpOnly cookie for web) plus signed Bearer tokens for native clients (`requireSignature: true`); optional Google ID-token sign-in is restricted to existing users with verified email."
                        },
                        {
                            label: "Payments & printing",
                            text:
                                "Midtrans Snap QRIS with a SHA-512-verified webhook (gross amount and status checks); ESC/POS 58 mm / 32-column receipt builder for network printers and Web Bluetooth."
                        },
                        {
                            label: "Realtime & storage",
                            text:
                                "`OrderSyncDO` broadcasts order events; R2 stores workspace-prefixed assets (`workspaces/<id>/...`) and segregated encrypted backups; KV backs cache/state helpers."
                        },
                        {
                            label: "Deploy & quality",
                            text:
                                "Cloudflare Workers deploy configs with per-environment bindings; Drizzle migrations run before Worker deploy; CI checks API and web packages before release."
                        }
                    ]
                },
                {
                    id: "edges",
                    title: "Edge cases & failure modes",
                    bullets: [
                        {
                            label: "Concurrent stock changes",
                            text:
                                "Order creation writes the order, items, and stock history in one D1 batch transaction; handler checks plus a DB trigger (`products.stock < 0`) abort the whole batch so partial stock writes cannot leak."
                        },
                        {
                            label: "Midtrans callbacks",
                            text:
                                "The unauthenticated webhook verifies the SHA-512 signature in constant time, checks gross amount and transaction status, refuses to guess workspace on order-number collisions, and broadcasts the paid event to the DO via `waitUntil`."
                        },
                        {
                            label: "Retries & duplicate requests",
                            text:
                                "Idempotency replays a stored success, rejects body mismatch with `422`, releases claims on non-2xx, and lets a stale claim be taken over after 60 s."
                        },
                        {
                            label: "Offline sync",
                            text:
                                "The outbox verifies connectivity with a lightweight GET (captive portals can lie about `navigator.onLine`), compares server netTotal with the local snapshot and raises a price-changed conflict instead of auto-paying, validates 2xx shapes, and backs off; unresolved conflicts stay visible to a manager."
                        },
                        {
                            label: "Stale shifts & cleanup",
                            text:
                                "Scheduled cron auto-closes shifts open longer than 12 h and deletes idempotency keys older than 24 h; logout or shift close is blocked while that user's outbox still has pending/syncing entries."
                        },
                        {
                            label: "Backup boundaries",
                            text:
                                "Missing or short passphrase fails closed; dumps over 100 MB abort with `too_large`; live session/verification rows never enter dumps; the `LKB1` header is authenticated as GCM AAD so edited PBKDF2 parameters fail decryption."
                        },
                        {
                            label: "D1 migration quirk",
                            text:
                                "Remote D1 keeps `foreign_keys=ON` and rejects `ADD COLUMN ... REFERENCES` with a non-NULL default, so workspace ownership is enforced by indexes and application checks in that spot (documented in the schema)."
                        }
                    ]
                },
                {
                    id: "security",
                    title: "Security & tenant isolation",
                    bullets: [
                        {
                            label: "Tenant isolation & RBAC",
                            text:
                                "Permissions and workspace memberships are read fresh from D1 on each request; deactivated users are rejected; role assignment guards against escalation (`holdsAllPermissions`); workspace-scoped queries filter by workspace ID."
                        },
                        {
                            label: "Login & bot protection",
                            text:
                                "Login is rate-limited 10/60 s per IP through a Workers binding (fail-open if the limiter is unavailable) and optionally gated by Turnstile (fail-closed: missing, invalid, unreachable, or timed-out verification returns 403 when configured)."
                        },
                        {
                            label: "Session transport",
                            text:
                                "The web app uses httpOnly Better Auth cookies; native clients use signed `set-auth-token` Bearer tokens while raw DB session tokens are rejected with `requireSignature: true`; Google sign-in checks RS256 signature, audience, issuer, expiry, and verified email, and never stores the provider tokens."
                        },
                        {
                            label: "Payment integrity",
                            text:
                                "Midtrans webhook signature verification (SHA-512, constant-time compare) plus gross-amount and status checks; order numbers are unique per workspace."
                        },
                        {
                            label: "Object storage",
                            text:
                                "R2 asset keys are workspace-prefixed; `backups/*` keys (including nested workspace backups) are never served through asset endpoints and return 404."
                        },
                        {
                            label: "Backup confidentiality",
                            text:
                                "AES-256-GCM with the authenticated `LKB1` header (salt/IV/iterations/rounds as AAD), PBKDF2 chained to 600k iterations, and a passphrase minimum of 16 characters."
                        }
                    ]
                },
                {
                    id: "reliability",
                    title: "Reliability & operations",
                    bullets: [
                        {
                            label: "Scheduled maintenance",
                            text:
                                "One daily cron (`0 19 * * *` UTC, 02:00 WIB) runs backup, shift auto-close (>12 h), and idempotency cleanup as isolated steps; a failing step does not skip the others, and failures are logged."
                        },
                        {
                            label: "Backup retention",
                            text:
                                "Daily backups kept 7, weekly kept 4, monthly kept 12 under date-based R2 keys; the decrypt script imports the same framing module used to encrypt."
                        },
                        {
                            label: "Realtime resilience",
                            text:
                                "OrderSyncDO uses WebSocket Hibernation with ping/pong heartbeats; broadcasts are fired with `waitUntil` so API responses are not blocked."
                        },
                        {
                            label: "Observability",
                            text:
                                "Workers observability is enabled in wrangler config, and the activity log records domain audit events (logins, backups, mutations) for admin review."
                        },
                        {
                            label: "Known limits",
                            text:
                                "D1's SQLite semantics and per-workspace DO serialization bound write throughput; backups are capped by Worker memory/CPU at 100 MB uncompressed; offline mode is deliberately cash-only; there is no distributed tracing/APM layer."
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
        badge: "GO // FIBER",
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
        demoUrl: null,
        overview: [
            "Built a high-throughput event telemetry and product analytics engine in **Go (Fiber)**: authenticated ingestion validates batches and pipelines them into **Redis Streams**, while a consumer-group batch worker persists to **PostgreSQL / TimescaleDB**.",
            "Engineered a multi-tenant **SvelteKit (Svelte 5)** dashboard with funnels, retention, live event feeds, project-scoped API keys, rate limiting, and **HMAC-signed webhook/alert delivery**."
        ],
        highlights: [
            "Go Fiber ingestion with project API keys, atomic batch validation & Redis Lua rate limits",
            "Redis Streams consumer group (XREADGROUP) with retries, XAUTOCLAIM recovery & DLQ",
            "PostgreSQL/TimescaleDB with BRIN/B-tree/GIN indexes, dedupe, compression & 90-day sweeper",
            "SvelteKit 5 dashboard, live pubsub feed, HMAC webhooks + SSRF-safe alert dispatcher"
        ],
        screenshots: [
            {
                src: `${ASSET_BASE}/kinetiq/desktop-hero-dark.png`,
                alt: "Kinetiq landing page in dark theme with hero headline and an illustrative analytics preview",
                caption:
                    "Landing page — dark hero with an embedded product preview (illustrative UI, not a production workload)."
            },
            {
                src: `${ASSET_BASE}/kinetiq/card-dark-1440.png`,
                alt: "Kinetiq projects dashboard in grid card view with dark theme, active and archived badges, and history ranges",
                caption:
                    "Projects workspace — card view with active/archived states, history ranges, and view controls."
            },
            {
                src: `${ASSET_BASE}/kinetiq/list-dark-1440.png`,
                alt: "Kinetiq projects dashboard in compact list view with dark theme",
                caption:
                    "Projects workspace — compact list view for scanning many projects and switching layout modes."
            }
        ],
        screenshotNote:
            "Captured from the dark theme with demo workspace/project data. Figures in the landing-page preview are illustrative, not production measurements.",
        architecture: {
            name: "Go Fiber Ingestion + Redis Streams + TimescaleDB",
            description:
                "Clients authenticate with project API keys and post single events or batches to the Go Fiber ingestion API. Validated events are pipelined with XADD into Redis Streams, consumed in XREADGROUP batches by a worker that writes to PostgreSQL/TimescaleDB, and surfaced through a SvelteKit dashboard plus HMAC-signed webhook/alert delivery.",
            mermaid: KINETIQ_MERMAID,
            steps: [
                "SDK / client sends events with project API key",
                "Go Fiber ingestion validates + XADD to Redis Streams",
                "Consumer group XREADGROUP batch worker",
                "PostgreSQL / TimescaleDB persistence + retention",
                "SvelteKit 5 dashboard, live feed & HMAC webhooks"
            ]
        },
        caseStudy: {
            lead:
                "Kinetiq is a self-hosted event telemetry and product analytics engine. The design question was how to accept bursty analytics traffic safely without making ingestion wait on database writes, while keeping the self-hosted footprint small enough for a team to run on one Docker Compose stack or a single Go binary.",
            sections: [
                {
                    id: "decisions",
                    title: "Architecture decisions & trade-offs",
                    intro:
                        "Ingestion and persistence are deliberately decoupled. The trade-offs below explain why the queue, storage, and self-host modes look the way they do.",
                    decisions: [
                        {
                            title: "Redis Streams as the ingestion buffer",
                            tradeoff: "Burst absorption vs eventual consistency & Redis ops",
                            body:
                                "Ingest authenticates, validates and enriches the batch, then pipelines `XADD` in chunks of at most 250 events and returns `202 Accepted`. Workers read with `XREADGROUP` under group `kinetiq-workers` and `XACK` only after persistence. `XTRIM MAXLEN ~500000` bounds stream memory; pending entries idle >30 s are reclaimed with `XAUTOCLAIM` every 30 s. The cost is eventual consistency — dashboard numbers reflect worker progress, not a synchronous write."
                        },
                        {
                            title: "Postgres first, TimescaleDB optional",
                            tradeoff: "Portable plain Postgres vs extension-specific compression",
                            body:
                                "Core storage is ordinary PostgreSQL tables (`events`, `persons`, `event_dead_letters`, and others) indexed for analytics: BRIN on `occurred_at`, B-tree on `(project_id, occurred_at)` and `(project_id, event_name, occurred_at)`, GIN on JSONB properties, and unique `(project_id, event_id)` for idempotent inserts. A migration enables TimescaleDB compression and a 30-day compression policy only when the extension is installed. This keeps plain Postgres viable at the cost of not relying on Timescale features everywhere."
                        },
                        {
                            title: "Consumer-group worker with retries and a DLQ",
                            tradeoff: "At-least-once processing complexity vs isolated failures",
                            body:
                                "Each message gets up to 5 DB persist attempts with exponential backoff (base 50 ms plus jitter). Poison payloads or exhausted retries go to `event_dead_letters` and are acked so they cannot block the stream. Person resolution (`$set` / `$set_once`), live pubsub, and async alert evaluation run after the event insert, so a side-effect failure is logged instead of discarding persisted telemetry. Duplicate inserts use `ON CONFLICT (project_id, event_id) DO NOTHING`."
                        },
                        {
                            title: "Single-binary Go-native mode (ADR-001)",
                            tradeoff: "Simple single-node deploy vs horizontal scale-out",
                            body:
                                "ADR-001 records the direction: embed the SvelteKit static UI with `go:embed`, replace the Better Auth/Bun sidecar with Go-native auth that preserves the Better Auth schema, and make Redis optional with in-memory fallbacks plus a durable DiskWAL for small installations. Interfaces remain so multi-replica setups can plug Redis and separate workers back in. The ADR is marked Proposed in the repo, while the core pieces (embedded UI, Go auth, optional Redis/WAL) exist in code. The trade-off is clear: fewer moving parts for one host, but a single-process deployment is not a scale-out architecture."
                        },
                        {
                            title: "Rate limiting fails open; API-key checks fail closed",
                            tradeoff: "Protect telemetry during Redis blips vs brief limit overruns",
                            body:
                                "Per-project fixed-window limits (default 500 events/s, configurable per project) run as a Redis Lua script; if Redis errors, the limiter allows the batch so a cache blip does not drop customer telemetry. API keys are `tlk_live_` / `tlk_test_` / legacy `sp_live_` strings validated by a 10-minute prefix cache and SHA-256 constant-time compare; one active key per project is enforced by a partial unique index, and invalid attempts are throttled at 20/min per IP."
                        },
                        {
                            title: "SSRF-safe outbound webhooks and alerts",
                            tradeoff: "Blocks some internal endpoints vs protects self-hosted installs",
                            body:
                                "Outbound HTTP uses a safe client that rejects non-http(s) schemes, redirects, and loopback/private/link-local/CGNAT/cloud-metadata IPs at dial time, so DNS rebinding cannot bypass the check. The alerting dispatcher supports Slack, Discord, Telegram, SMTP, and custom webhooks with optional HMAC-SHA256 signing. The webhook package also provides timestamped `timestamp.payload` signing (`X-Kinetiq-Timestamp`), 5 delivery attempts with exponential backoff (5 s → 30 m cap), and a closed/open/half-open circuit-breaker primitive with a 5-minute open window."
                        }
                    ]
                },
                {
                    id: "build",
                    title: "How it is built",
                    bullets: [
                        {
                            label: "Ingestion API",
                            text:
                                "Go Fiber v2 public ingest endpoint accepts single or batch payloads (max 100 events default, 16 KB properties per event), rejects the whole batch with field-level details if any event is invalid, clamps `occurred_at` to [now − 90 days, now + 1 hour], enriches UA/GeoIP, chunks XADD at ≤250 events per pipeline, and returns `202 Accepted`."
                        },
                        {
                            label: "Queue & worker",
                            text:
                                "Redis Streams `events:stream` with consumer group `kinetiq-workers`; per-message retries with jitter; dead-letter table; pending recovery via XAUTOCLAIM (>30 s idle, checked every 30 s); stream trimmed to approximately 500k entries."
                        },
                        {
                            label: "Storage",
                            text:
                                "PostgreSQL 16 (TimescaleDB image in Docker Compose) with sqlc-generated queries, BRIN/B-tree/GIN indexes, unique event dedupe, person resolution, hourly retention sweeper defaulting to 90 days, and per-project retention policies via API/CLI."
                        },
                        {
                            label: "Dashboard",
                            text:
                                "SvelteKit 5 dashboard built with Svelte 5 for projects, event analytics, funnels, retention, live event streams over pubsub, alerts, and team permissions."
                        },
                        {
                            label: "Alerts & webhooks",
                            text:
                                "Alert rules evaluate asynchronously after event persistence; the dispatcher sends Slack, Discord, Telegram, SMTP, or custom webhook payloads, signing custom webhooks with HMAC-SHA256 when a secret is configured."
                        },
                        {
                            label: "Operations",
                            text:
                                "Docker Compose stack (TimescaleDB PG16, Redis 7, migration job, API/worker/web), CLI maintenance commands such as `kinetiq retention preview|run`, optional single-binary mode with embedded UI and DiskWAL, OpenTelemetry OTLP config hooks, health probes, and a `doctor` command."
                        }
                    ]
                },
                {
                    id: "edges",
                    title: "Edge cases & failure modes",
                    bullets: [
                        {
                            label: "Batch atomicity & limits",
                            text:
                                "One invalid event rejects the whole batch with `400` and per-event field details; batch-size and per-event properties limits are checked before enqueue; request body size is capped at 256 KB by default."
                        },
                        {
                            label: "Clock skew",
                            text:
                                "Client timestamps are clamped to [now − 90 days, now + 1 hour]; out-of-range values fall back to server receive time."
                        },
                        {
                            label: "Queue failures",
                            text:
                                "If enqueue fails, ingestion responds `503` instead of silently accepting; rate-limiter backend errors fail open so telemetry is not dropped during a Redis hiccup."
                        },
                        {
                            label: "Poison messages & stuck consumers",
                            text:
                                "Malformed envelopes or missing data go straight to dead letters and are acked; DB persist failures retry 5× and then dead-letter; pending entries idle >30 s are claimed by another consumer every 30 s."
                        },
                        {
                            label: "Duplicate events",
                            text:
                                "`ON CONFLICT (project_id, event_id) DO NOTHING` backed by a unique index means client retries cannot double-count."
                        },
                        {
                            label: "Enrichment side effects",
                            text:
                                "Person resolution, live pubsub, and alert evaluation run after event insert and are best-effort (logged), so a side-effect failure cannot discard the persisted event."
                        },
                        {
                            label: "Retention & storage growth",
                            text:
                                "An hourly sweeper purges events beyond project retention (default 90 days); stream trimming and TimescaleDB compression (30-day policy when the extension exists) bound disk usage."
                        }
                    ]
                },
                {
                    id: "security",
                    title: "Security & tenant isolation",
                    bullets: [
                        {
                            label: "API key handling",
                            text:
                                "Prefix lookup plus SHA-256 hash compare in constant time; keys can be revoked via `revoked_at`; a partial unique index enforces one active key per project; prefix cache TTL is 10 minutes; invalid-key attempts are throttled at 20/min per IP."
                        },
                        {
                            label: "Tenant authorization",
                            text:
                                "Dashboard and API resources are scoped by project membership/role; retention writes require owner/admin; auth can run as a sidecar or in Go-native mode while preserving the Better Auth schema."
                        },
                        {
                            label: "Webhook authenticity",
                            text:
                                "Custom alert webhook payloads are HMAC-SHA256 signed in `X-Kinetiq-Signature`; the webhook package signs `timestamp.payload` with `X-Kinetiq-Timestamp` and includes timestamp-age and constant-time verification helpers."
                        },
                        {
                            label: "SSRF defenses",
                            text:
                                "The shared safe HTTP client rejects non-http(s), redirects, and unsafe resolved IPs at dial time (loopback, private, link-local, CGNAT, metadata); alert destination URLs are validated with `IsSafeTargetURL`; SMTP headers are sanitized and SMTP secrets are stored encrypted (`DecryptSecret`)."
                        },
                        {
                            label: "Input hygiene",
                            text:
                                "Atomic field validation, body and property caps, UUID parsing, and structured error codes keep malformed payloads from reaching the queue."
                        }
                    ]
                },
                {
                    id: "reliability",
                    title: "Reliability & operations",
                    bullets: [
                        {
                            label: "At-least-once processing",
                            text:
                                "Consumer group + pending-entry recovery + DLQ; XACK happens after commit; duplicate suppression is enforced on insert."
                        },
                        {
                            label: "Bounded memory & disk",
                            text:
                                "Stream trimming to ~500k entries, hourly retention sweeper, and TimescaleDB compression/retention when available prevent unbounded growth."
                        },
                        {
                            label: "Self-host ergonomics",
                            text:
                                "Compose healthchecks, single-binary mode with embedded UI, optional Redis with DiskWAL for single-process runs, CLI retention preview/run, and backup/restore/upgrade/DR runbooks in docs."
                        },
                        {
                            label: "Observability",
                            text:
                                "OpenTelemetry OTLP configuration and metrics counters (accepted/rejected events, retries, dead letters, worker persists), structured `slog` logs, health probes, and a `doctor` command."
                        },
                        {
                            label: "Known limits",
                            text:
                                "README benchmarks are lab/k6 measurements, not production claims; the default worker loop is a single consumer process, and scaling out requires more consumers on Redis rather than just API replicas; when Redis is disabled, queueing uses in-memory/DiskWAL with single-process semantics; HMAC webhooks authenticate payloads but do not encrypt them."
                        }
                    ]
                }
            ]
        }
    }
];

export const getProject = (id) => PROJECTS.find((project) => project.id === id);
