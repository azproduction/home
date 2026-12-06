# Mikhail Davydov

Birth Date: 2 April 1986; Location: Berlin, Germany; [azproduction.me](https://azproduction.me) · [LinkedIn](https://linkedin.com/in/azproduction/en) · [GitHub](https://github.com/azproduction)

Staff Engineer and Tech Leader working across the whole stack with TypeScript, Rust, React, React Native, Node.js, and federated GraphQL. I lead engineering teams and the AI agents that work with them: clear scope, freedom inside guardrails, and results I can check, not trust. I write the ADRs teams build on and mentor engineers to work the same way.

## Professional Experience

### Staff Engineer, Tech Leader

Crypto Start-Up (undisclosed for personal security) April 2025 – Present; Berlin, DE (Remote)

- **Team & Delivery:** Lead a team of 5 on a React Native mobile application within a 25-engineer organization (4 teams), working toward the first product release.
- **Cross-Team Contracts:** Designed and shipped the federated GraphQL schema across 4 services and 4 teams as the contract between them. Wrote ADRs on schema ownership, deprecation, and query-complexity limits.
- **Chain Indexer & Core SDK:** Owned the indexer from evaluation to delivery: built and benchmarked a competing prototype in 3 days (77% lower cost at 1M users) as hard data for the CTO; several of its ideas went into the final design. Then took the CTO's Rust core SDK from PoC to a real product: the shared core of 3 mobile apps and a safety layer for non-engineers building UIs. Migrated 8 repos off SubQuery, proven safe by shadow-running both indexers and comparing every result, plus mainnet runs.
- **Release & Quality:** Designed and built how we ship: a nightly pipeline that releases only what changed, gates it on end-to-end tests on real devices, and promotes it through staging to the app stores. Took it from a noisy integration phase to stable, with failures reported automatically to the owning teams.
- **Agentic Development:** Wrote the company-wide AI development playbook and ADRs for AI governance and the npm supply chain: sandboxed agents, 8 self-improving skills, blind review by default, and a risk-based CI review gate in rollout; cheap task-specific models for screen reading and classification. Result: about 3× more features shipped (ticket volume, time to production); bug repros reach other teams in under 30 minutes.

### Staff Frontend Engineer, Tech Leader

Food Tech Start-Up (undisclosed, NDA) March 2024 – April 2025; Berlin, DE (Remote)

- **Full-Cycle Delivery:** Led a team of 5 within a 20-engineer org (4 teams) to design and deploy a high-performance React Native mobile application. Owned the full cycle from design to production. Delivered a production-ready version within 4 months via OTA updates, dynamic feature flags, and Expo PR previews that cut review times from hours to minutes.
- **Company-Wide GraphQL Initiative:** Drove GraphQL adoption across 3 cross-functional teams. Wrote ADRs on federation schema, scoped queries, deprecation policy, and schema isolation.
- **Developer-Led QA:** In an environment without dedicated QA, established a quality framework with developer-led E2E testing, feature flags, and gradual rollouts. Targeted user tests with early adopters cut average order processing time by 7 minutes.

### Principal Frontend Engineer (Promoted from Senior)

ARRIVAL (NASDAQ:ARVL) [arrival.com](https://arrival.com/) February 2021 – March 2024; Berlin, DE

- **Design System Ownership:** Led the company-wide design system used by 40 developers across 6 of 8 teams. Reached a 9/10 satisfaction rating through regular feedback loops and visual regression, compatibility, and E2E testing.
- **GraphQL Transformation:** Led a GraphQL initiative benefiting ~80 developers – reducing API documentation lookup from 30 to 5 minutes and consolidating 7 duplicated endpoints. Authored multiple ADRs with impact on all engineering teams.
- **Internal Tools:** Built an online IDE for the in-house assembly language: a debugger like Chrome DevTools, with stepping and state inspection, used by engineers, integrators, and factory staff. Tech: TypeScript, Node.js, React, GraphQL.

### Senior JavaScript Developer, Tech Leader

Matterway (ex-Productive Mobile) [matterway.io](https://matterway.io/) February 2015 – February 2021; Berlin, DE

Designed and maintained four generations of flagship products (Studio — visual IDE, Assistant — mobile automation runner, Marketplace) in an 8-engineer team. Conducted 20+ interviews; recruited and onboarded 5 frontend developers. Tech: TypeScript, React Native, Node.js, React, GraphQL.

### Senior JavaScript Developer, Tech Leader

Yandex (NASDAQ:YNDX) [company.yandex.com](https://company.yandex.com/) January 2011 – August 2014; Yekaterinburg, RU

Designed the front-end architecture for **Yandex.Taxi** (taxi.yandex.ru) as part of a 5-member team, reducing mobile startup time by 50% on legacy devices. Active development of Yandex Mail, Weather, and Chat. Developed and delivered 12 courses at Yandex Interface School - trained 200+ developers over two years, with 50 later joining Yandex. Spoke at 10+ conferences in Russia, Europe, and India.

_Earlier and shorter roles since 2006 are on my LinkedIn profile and website._

## Education

Kalashnikov Izhevsk State Technical University [inter.istu.ru](https://inter.istu.ru) 2003 – 2008; Master in Computer Science

## Skills

- **Languages:** JavaScript (20+ years), TypeScript (10+ years), Rust (since 2026).
- **Frontend:** React (10+ years), React Native + Expo (6+ years), State management (Redux, Zustand, RxJS, 10+ years), Vite, Webpack, E2E testing (Puppeteer, Playwright, Detox, 6+ years), Unit testing (Jest, Vitest, 8+ years), Module Federation, Storybook.
- **Backend & Platform:** Node.js (10+ years), GraphQL with Apollo and Cosmo Federation (6+ years), Temporal, Postgres, MongoDB, Redis, ClickHouse, SQLite, S3/R2, Kubernetes (2+ years), Docker (4+ years), Helm, Terraform, AWS (5+ years), Prometheus, Grafana, Datadog, Jaeger.
- **AI & Tooling:** AI-assisted development (3+ years), Claude Code (since 2025) with in-house skills, rule packs and MCPs, multi-agent verification pipelines, Docker + iptables sandboxes.
- **Leadership:** Technical leadership (10+ years), cross-team architecture, ADR authorship, mentorship.
- **Tools:** Git (14+ years), macOS, WebStorm, Jenkins, GitLab CI, ESLint, Prettier, Jira, Linear, Rex.
