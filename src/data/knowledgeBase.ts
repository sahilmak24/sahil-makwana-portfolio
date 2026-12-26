export interface KnowledgeChunk {
  id: string;
  projectId: string;
  projectTitle: string;
  section: string;
  keywords: string[];
  content: string;
}

export interface ProjectDeepDiveSection {
  title: string;
  items: string[];
}

export interface ArchitectureStep {
  step: string;
  operationTitle: string;
  operation: string;
  techWork: string;
  tag: string;
  connector?: string;
}

export interface ProjectDeepDive {
  id: string;
  title: string;
  role: string;
  period: string;
  tagline: string;
  accent: 'cyan' | 'blue' | 'purple' | 'emerald' | 'amber';
  overview: string;
  techStack: string[];
  architectureDiagram?: string;
  architectureFlow: ArchitectureStep[];
  sections: ProjectDeepDiveSection[];
  sampleQuestions: string[];
}

export const PROJECT_DEEP_DIVES: Record<string, ProjectDeepDive> = {
  'radiaant-mart': {
    id: 'radiaant-mart',
    title: 'Radiaant Mart',
    role: 'Full Stack Developer — Radiaant Captive India Pvt. Ltd.',
    period: 'Feb 2026 – Present',
    tagline: 'Full-stack B2C + B2B Indian Electronics & Audio Marketplace',
    accent: 'cyan',
    overview:
      'A multi-vendor retail, wholesale bulk procurement, and flash-sale marketplace unifying four experiences on one platform: Consumer Retail Storefront (B2C), Wholesale Portal (B2B), Seller Console (3P Partners + 1P Warehouse), and Admin & Operations Console.',
    techStack: [
      'React 18',
      'Vite 5',
      'React Router v6',
      'Three.js',
      'Socket.IO',
      'NestJS 12 (TS/ESM)',
      'PostgreSQL 16',
      'PgBouncer',
      'Redis 7.4',
      'Meilisearch',
      'PDFKit',
      'Caddy',
      'Docker Compose',
      'Prometheus',
      'k6',
    ],
    architectureDiagram: `[React Desktop / Adaptive Mobile UI]  <── Socket.IO (/realtime) ──> [Redis Adapter]
        │  REST (/api/v1) + Cookies/JWT                                    ▲
        ▼                                                                  │
   [Caddy TLS Proxy] ──> [NestJS API Instances] ──> [PgBouncer :6432] ──> [PostgreSQL 16 (Source of Truth)]
                                  │                                        ▲
                                  ├──> [Redis 7.4 (Cache / Flash-Sale Lua)]│
                                  ├──> [Meilisearch (Search Index)]        │
                                  └──> [Outbox Events Table] ──> [Background Worker (:5432 direct)]
                                                                       ├── GST Invoice PDFs
                                                                       ├── Live WS Broadcasts
                                                                       ├── Hold Expiry & Refunds
                                                                       └── Partner Payout Releases`,
    architectureFlow: [
      {
        step: '01',
        operationTitle: 'Browse & Resolve Price',
        operation: 'Search products, inspect 360° previews & apply Quote / B2B tier / Sale / Retail pricing.',
        techWork: 'React 18 + Three.js, adaptive mobile UI, Meilisearch / pg_trgm, integer-paise PricingService',
        tag: 'Discovery',
        connector: 'Checkout',
      },
      {
        step: '02',
        operationTitle: 'Flash-Sale Gate & Hold',
        operation: 'Enforce per-user flash limits and lock stock for 10 min without overselling.',
        techWork: 'Atomic Redis Lua SaleGate + Idempotency-Key + Postgres CHECK (reserved <= on_hand)',
        tag: 'No-Oversell',
        connector: 'Pay / COD',
      },
      {
        step: '03',
        operationTitle: 'Pay & Hold Recovery',
        operation: 'Verify pincode/COD eligibility, capture payment, and recover or refund late webhooks.',
        techWork: 'NestJS /verify + webhook_events dedupe + Worker expireDue Razorpay check',
        tag: 'Payments',
        connector: 'ACID Split',
      },
      {
        step: '04',
        operationTitle: 'Split Orders & Outbox',
        operation: 'Split mixed 1P/3P carts per seller with proportional tax & push live room alerts.',
        techWork: 'OrderWriter atomic split + outbox_events table → Worker → Socket.IO & Meilisearch',
        tag: 'Outbox',
        connector: 'Fulfill',
      },
      {
        step: '05',
        operationTitle: 'GST Invoices & Payouts',
        operation: 'Generate financial-year tax PDFs and release partner payouts post return window.',
        techWork: 'PDFKit A4 invoices (RM/YY-YY/000001), Commission/GST/TCS/TDS, PgBouncer + k6',
        tag: 'Settlement',
      },
    ],
    sections: [
      {
        title: 'Four Unified Platform Experiences',
        items: [
          'Retail Storefront (B2C): Live stock updates, 360° interactive Three.js product previews, flash sales, single-use rotating coupons, and Razorpay/COD checkout.',
          'Wholesale Portal (B2B): Business KYC onboarding (GSTIN verification), buyer-mode switching, bulk quantity tiers, MOQ/pack-size enforcement, and Request-for-Quote (RFQ) negotiation.',
          'Seller Console (3P + 1P Warehouse): Catalog submission, real-time incoming order alerts, shipping/AWB dispatch, and payout statements with Commission, GST on Commission, TCS, and 194-O TDS breakdowns.',
          'Admin & Operations Console: Centralized KPI dashboard, moderation queues (products, KYC, reviews, returns/COD refunds, support SLA tickets), pincode serviceability rules, and dynamic sales.',
        ],
      },
      {
        title: 'Concurrency-Safe Flash Sale & Checkout (No-Oversell)',
        items: [
          'Cart checks live availability without locking stock so shoppers cannot hoard units in carts.',
          'POST /checkout + Idempotency-Key runs an atomic Redis Lua gate (SaleGate) first for flash sales to enforce unitsAllocated and perCustomerLimit before hitting PostgreSQL.',
          'PostgreSQL transaction updates stock_levels (reserved = reserved + qty) guarded by CHECK (reserved <= on_hand) and creates time-bound stock_reservations (10 min normal / extended on payment start).',
          'Payment & Recovery: Pre-validates pincode serviceability and COD eligibility; supports Razorpay verify, deduplicated webhooks (webhook_events), and a worker expiry sweeper (expireDue) that checks Razorpay before releasing holds—converting late payments to orders if stock remains or auto-refunding if sold out.',
        ],
      },
      {
        title: 'Discovery, Adaptive Mobile UI & Pricing Engine',
        items: [
          'Adaptive Mobile UI (src/mobile/device.js) swaps in phone-specific screens (sticky search header, bottom tab bar, swipe galleries, fullscreen 360° modal, bottom-sheet filters/checkout) without altering desktop views.',
          'Catalog search queries Meilisearch with clean fallback to PostgreSQL GIN trigram (pg_trgm) fuzzy search.',
          'PricingService computes all money in integer paise in strict priority order: Accepted Quote Price -> B2B Tier Price (+ MOQ / Pack Size validation) -> Flash / Storewide Sale Price -> Retail Price, then coupon & pincode shipping rules.',
        ],
      },
      {
        title: 'Multi-Seller Splitting, Outbox, GST & Payouts',
        items: [
          'OrderWriter splits mixed 1P + 3P carts into one order per vendor inside a single atomic DB transaction, proportionally allocating discounts, shipping fees, and inclusive CGST/SGST/IGST.',
          'Transactional Outbox (outbox_events) dispatches order.placed, stock.changed, and order.status_changed asynchronously via the Worker to Socket.IO rooms (vendor:<id>, order:<no>, user:<id>) and Meilisearch.',
          'Generates gapless financial-year GST invoices (RM/YY-YY/000001) as A4 PDFs plus packing/shipping labels; holds partner payouts until category return windows close before releasing Commission/GST/TCS/TDS settlements.',
        ],
      },
      {
        title: 'Auth, DPDP Compliance & Scale (1–10 Lakh Users)',
        items: [
          'Passwordless OTP (5-min expiry, hashed & rate-limited per phone/IP) for customers and Argon2id + optional 2FA/TOTP for staff/sellers.',
          '15-min access tokens + httpOnly refresh cookies stored as SHA-256 hashes in auth_sessions; reusing a rotated token revokes the entire session.',
          'DPDP compliance: /me/export and /me/delete anonymize PII and free phone numbers while preserving tax/invoice records.',
          'Scale tuning: GIN trigram & B-tree queue indexes (0010_scale_indexes.sql), PgBouncer transaction pooling, 30s cached admin KPIs, server-side debounced pagination (useServerPaging), Prometheus /metrics, and k6 load scripts (flash-sale.js & full-load.js).',
        ],
      },
    ],
    sampleQuestions: [
      'How does Radiaant Mart prevent overselling during flash sales?',
      'Explain PricingService priority order and B2B quoting in Radiaant Mart.',
      'How does the Transactional Outbox and multi-seller order split work?',
      'How is Radiaant Mart tuned for 1–10 lakh users and DPDP compliance?',
    ],
  },
  'trackify': {
    id: 'trackify',
    title: 'Trackify (FOS)',
    role: 'Full Stack Developer — Radiaant Captive India Pvt. Ltd.',
    period: 'Feb 2026 – Present',
    tagline: 'Field officer trip tracking, live GPS monitoring & reimbursement system',
    accent: 'blue',
    overview:
      'An operations and field-force tracking portal built with React (Vite, Tailwind) and Socket.IO to manage field officer hierarchies, live GPS telemetry, attendance, trip reimbursements, and daily target imports.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Socket.IO', 'Node.js', 'Excel Bulk Import'],
    architectureFlow: [
      {
        step: '01',
        operationTitle: 'Hierarchy & Target Setup',
        operation: 'Onboard field officers under team leads and load daily field visit targets.',
        techWork: 'React (Vite, Tailwind) RBAC (Super Admin / HOD / Team Lead) + bulk Excel import',
        tag: 'RBAC',
        connector: 'Trip Start',
      },
      {
        step: '02',
        operationTitle: 'Live GPS Streaming',
        operation: 'Field officers broadcast live route coordinates continuously during active trips.',
        techWork: 'Socket.IO real-time telemetry stream pushing officer coordinates to Node.js server',
        tag: 'Socket.IO',
        connector: 'Map Sync',
      },
      {
        step: '03',
        operationTitle: 'Real-Time Team Map',
        operation: 'Leads monitor active field officers and live trip progress across territories.',
        techWork: 'Interactive React map view updated via Socket.IO events scoped by team hierarchy',
        tag: 'Live Map',
        connector: 'MIS Export',
      },
      {
        step: '04',
        operationTitle: 'Trips & Reimbursements',
        operation: 'Compile attendance, collection logs, and distance-based travel payouts.',
        techWork: 'Automated attendance, trip & collection report engine with per-km reimbursement rules',
        tag: 'Reports',
      },
    ],
    sections: [
      {
        title: 'Core Architecture & Capabilities',
        items: [
          'Role-Based Admin Portal: Dedicated dashboards for Super Admin, HOD, and Team Lead covering organizational hierarchy, officer onboarding, and historical trip logs.',
          'Real-Time GPS Telemetry: Socket.IO pipeline streaming live field officer coordinates onto an interactive map for real-time team monitoring.',
          'Reporting & Operations: Attendance, trip distance, and collection reports with configurable per-km reimbursement rates, plus bulk Excel import for daily target lists.',
        ],
      },
    ],
    sampleQuestions: [
      'What roles and real-time features did Sahil build in Trackify (FOS)?',
      'How are GPS tracking and reimbursements handled in Trackify?',
    ],
  },
  'pivc': {
    id: 'pivc',
    title: 'PIVC',
    role: 'Full Stack Developer — Radiaant Captive India Pvt. Ltd.',
    period: 'Feb 2026 – Present',
    tagline: 'Multi-tenant insurance video verification and fraud-detection platform',
    accent: 'purple',
    overview:
      'A team-built, multi-tenant insurance verification platform spanning live video verification, automated face-matching, QA review workflows, and fraud investigation (FIU) reporting.',
    techStack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'face-api.js'],
    architectureFlow: [
      {
        step: '01',
        operationTitle: 'Video Verification',
        operation: 'Conduct guided customer video KYC with questionnaires & observation capture.',
        techWork: 'Multi-tenant React/Vite UI with updated questionnaires & auto-filled Final Observation',
        tag: 'Workflow',
        connector: 'Final Photo',
      },
      {
        step: '02',
        operationTitle: 'Face-Match & Cleanup',
        operation: 'Discard poor-quality snapshots and verify identity only on the finalized capture.',
        techWork: 'Reworked face-api.js matcher executed on finalized photo + manual capture deletion',
        tag: 'face-api.js',
        connector: 'Send to QA',
      },
      {
        step: '03',
        operationTitle: 'Gated QA Routing',
        operation: 'Block incomplete cases and route verified submissions with agent ownership.',
        techWork: 'Node.js/Express + PostgreSQL gated "Send to QA" transition & "Submitted By" tracking',
        tag: 'Audit Gate',
        connector: 'QA / FIU',
      },
      {
        step: '04',
        operationTitle: 'QA Review & FIU Audit',
        operation: 'Assign cases, mark QA Verified, print reports, and export FIU fraud mail logs.',
        techWork: 'QA dashboard ("My Cases" filter, print report) + FIU mail logs with MIS export columns',
        tag: 'QA & MIS',
      },
    ],
    sections: [
      {
        title: 'Workflows & Fraud Controls Built',
        items: [
          'Video Verification Flow: Updated dynamic questionnaires, auto-filled Final Observation summaries, gated "Send to QA" state transitions, and "Submitted By" accountability tracking.',
          'Face-Match Rework (face-api.js): Refactored identity matching to run specifically against the finalized photo capture, with manual deletion of poor-quality captures.',
          'QA & FIU Operations: Built the QA dashboard (case assignment, "QA Verified" status, print-ready verification report), FIU mail logs with MIS export columns, and a "My Cases" filter.',
        ],
      },
    ],
    sampleQuestions: [
      'How did Sahil improve the face-match flow in PIVC?',
      'What QA and fraud investigation features were built for PIVC?',
    ],
  },
  'radiaant-meet': {
    id: 'radiaant-meet',
    title: 'Radiaant Meet',
    role: 'Full Stack Developer — Radiaant Captive India Pvt. Ltd.',
    period: 'Feb 2026 – Present',
    tagline: 'Cross-platform WebRTC video conferencing platform (Web + Android)',
    accent: 'emerald',
    overview:
      'Built and maintained a production video conferencing platform across React/Next.js (Web), bare React Native (Android), and a Node.js/Express token server on LiveKit as the core WebRTC SFU engine.',
    techStack: ['React / Next.js', 'React Native (Android)', 'LiveKit', 'WebRTC', 'Node.js / Express', 'Render'],
    architectureFlow: [
      {
        step: '01',
        operationTitle: 'Role Auth & Join',
        operation: 'Authenticate participants with server-enforced roles and device selection.',
        techWork: 'Node.js/Express token server (Render) issuing LiveKit JWTs + role audit logging',
        tag: 'Token Auth',
        connector: 'WebRTC',
      },
      {
        step: '02',
        operationTitle: 'Capture & Deterrence',
        operation: 'Stream video/screen safely while preventing unauthorized capture on web & Android.',
        techWork: 'React/Next.js virtual BGs + rotating watermarks; RN custom WebRTC source + FLAG_SECURE',
        tag: 'Media Guard',
        connector: 'Data Sync',
      },
      {
        step: '03',
        operationTitle: 'Interactive Data Plane',
        operation: 'Deliver persistent late-joiner chat, reactions, hand-raise, whiteboard & captions.',
        techWork: 'Custom LiveKit WebRTC data-channel protocols + spotlight pinning state sync',
        tag: 'Data Channel',
        connector: 'SFU Route',
      },
      {
        step: '04',
        operationTitle: 'SFU Routing & Cost Opt.',
        operation: 'Route multi-party streams across web/mobile while optimizing per-minute billing.',
        techWork: 'LiveKit WebRTC SFU + infra cost analysis (LiveKit Cloud vs. self-hosted SFU)',
        tag: 'LiveKit SFU',
      },
    ],
    sections: [
      {
        title: 'Web Platform & Data-Channel Protocols',
        items: [
          'Built the React/Next.js web client and Node.js/Express LiveKit token server deployed on Render.',
          'Led a feature gap-analysis against Google Meet and shipped device selectors, virtual backgrounds, persistent chat for late joiners, and pin-to-spotlight.',
          'Owned LiveKit data-channel protocols powering real-time chat, reactions, hand-raise, collaborative whiteboard, and live captions.',
        ],
      },
      {
        title: 'Content Protection, Mobile Pipeline & Infra Costing',
        items: [
          'Delivered capture deterrents and rotating watermark overlays (name, email, timestamp) backed by server-trusted roles and audit logging.',
          'Android (bare React Native): Redesigned the capture pipeline into a custom WebRTC video source to resolve a screen-share/recording conflict, and implemented FLAG_SECURE with dynamic role switching.',
          'Evaluated infrastructure economics comparing LiveKit Cloud limits against self-hosting the open-source SFU to eliminate per-minute billing.',
        ],
      },
    ],
    sampleQuestions: [
      'How did Sahil solve the Android screen-share/recording conflict in Radiaant Meet?',
      'How are watermarking and data-channel features handled in Radiaant Meet?',
    ],
  },
  'mangobox': {
    id: 'mangobox',
    title: 'MangoBox',
    role: 'Full Stack Developer — Radiaant Captive India Pvt. Ltd.',
    period: 'Feb 2026 – Present',
    tagline: '3-role React Native mango ordering mobile app (Customer, Vendor, Admin)',
    accent: 'amber',
    overview:
      'Built a React Native + TypeScript mobile ordering application featuring dedicated dashboards and workflows for Customers, Vendors, and Admins, backed by Redux Toolkit, React Navigation, and a 10-table PostgreSQL schema.',
    techStack: ['React Native (CLI)', 'TypeScript', 'Redux Toolkit', 'React Navigation', 'PostgreSQL'],
    architectureFlow: [
      {
        step: '01',
        operationTitle: '3-Role Mobile Entry',
        operation: 'Route Customer, Vendor, and Admin users into role-specific dashboards & screens.',
        techWork: 'React Native (CLI) + TypeScript + React Navigation role-based screen stacks',
        tag: '3 Roles',
        connector: 'Browse / Cart',
      },
      {
        step: '02',
        operationTitle: 'Catalog, Cart & Favorites',
        operation: 'Manage customer cart, saved favorites, orders, and vendor product catalogs cleanly.',
        techWork: 'Redux Toolkit global slices for cart, orders, favorites & vendor product state',
        tag: 'Redux Toolkit',
        connector: 'Place Order',
      },
      {
        step: '03',
        operationTitle: 'Relational Data Model',
        operation: 'Store users, vendor inventory, carts, and multi-stage orders with referential integrity.',
        techWork: 'Designed 10-table PostgreSQL database schema supporting multi-role queries',
        tag: 'PostgreSQL',
        connector: 'Fulfillment',
      },
      {
        step: '04',
        operationTitle: 'Order Lifecycle Tracking',
        operation: 'Customer places an order, vendor updates fulfillment status, and customer tracks it live.',
        techWork: 'End-to-end order status flow synchronized across Customer & Vendor dashboards',
        tag: 'Order Flow',
      },
    ],
    sections: [
      {
        title: 'Mobile Architecture & Data Design',
        items: [
          'Built a React Native + TypeScript mobile application with 3 distinct roles (Customer, Vendor, Admin), each with dedicated dashboards and navigation flows.',
          'Managed client-side state for cart items, orders, favorites, and vendor product listings using Redux Toolkit and React Navigation.',
          'Designed the 10-table PostgreSQL schema and complete order lifecycle: customer places an order, vendor updates its status, and customer tracks fulfillment.',
        ],
      },
    ],
    sampleQuestions: [
      'How is state and navigation structured across the 3 roles in MangoBox?',
      'Explain the PostgreSQL schema and order flow in MangoBox.',
    ],
  },
};

export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  // Radiaant Mart chunks
  {
    id: 'rm-overview',
    projectId: 'radiaant-mart',
    projectTitle: 'Radiaant Mart',
    section: 'Project Overview & Four Platforms',
    keywords: ['radiaant mart', 'marketplace', 'b2c', 'b2b', 'wholesale', 'seller console', 'admin', 'electronics', 'audio', '360', 'three.js', 'rfq', 'kyc', 'gstin', 'razorpay', 'cod'],
    content:
      'Radiaant Mart is a full-stack B2C + B2B Indian Electronics & Audio Marketplace built for multi-vendor retail, wholesale bulk procurement, and flash-sale concurrency. It unifies four experiences: (1) Retail Storefront (B2C) with live stock updates, 360° interactive Three.js product previews, flash sales, single-use rotating coupons, and Razorpay/COD checkout; (2) Wholesale Portal (B2B) with GSTIN KYC onboarding, buyer-mode switching, bulk quantity tiers, MOQ/pack-size enforcement, and Request-for-Quote (RFQ) negotiation; (3) Seller Console (3P Partners + 1P Warehouse) with catalog submission, real-time order alerts, shipping/AWB dispatch, and payout statements with Commission, GST on Commission, TCS, and TDS breakdowns; (4) Admin & Operations Console with KPI dashboards, moderation queues, pincode serviceability rules, and dynamic sales.',
  },
  {
    id: 'rm-stack-arch',
    projectId: 'radiaant-mart',
    projectTitle: 'Radiaant Mart',
    section: 'Tech Stack & End-to-End Architecture',
    keywords: ['tech stack', 'architecture', 'react', 'vite', 'nestjs', 'postgresql', 'pgbouncer', 'redis', 'meilisearch', 'caddy', 'docker', 'pdfkit', 'prometheus', 'k6', 'socket.io', 'worker', 'outbox'],
    content:
      'Tech stack: Frontend (Radiaant-Mart-UI) uses React 18, Vite 5, React Router v6, Three.js, Socket.IO Client, Lucide Icons, and custom CSS with an adaptive mobile layout (src/mobile/). Backend & Worker (Radiaant-Mart-backend) use NestJS 12 (TypeScript, ESM), Express, Swagger/OpenAPI, Pino logging, Prometheus metrics (prom-client), and PDFKit. Data & infra: PostgreSQL 16 (source of truth + pg_trgm & CHECK/exclusion constraints), PgBouncer (:6432 transaction pooling), Redis 7.4 (cache, Lua flash-sale gate, rate limiting, Socket.IO pub/sub), Meilisearch, S3-compatible storage, Caddy reverse proxy with sticky WS load balancing, Docker Compose, and k6 load tests. Traffic flows from React UI through Caddy TLS Proxy to NestJS API instances, PgBouncer -> PostgreSQL 16, Redis 7.4, Meilisearch, and an Outbox Events table consumed by a direct :5432 Background Worker handling GST Invoice PDFs, live WebSocket broadcasts, hold expiry & refunds, and partner payout releases.',
  },
  {
    id: 'rm-auth-dpdp',
    projectId: 'radiaant-mart',
    projectTitle: 'Radiaant Mart',
    section: 'Authentication, Token Rotation & DPDP Privacy',
    keywords: ['auth', 'otp', 'argon2', '2fa', 'totp', 'jwt', 'token rotation', 'theft detection', 'httponly', 'sha-256', 'dpdp', 'privacy', 'export', 'anonymize', 'security'],
    content:
      'Authentication & Privacy: Customers authenticate via passwordless OTP (hashed, rate-limited per phone/IP, 5-minute expiry), while staff and sellers use Argon2id passwords with optional 2FA/TOTP. Access tokens are short-lived (15 min), and refresh tokens live in httpOnly cookies with SHA-256 hashes stored in auth_sessions—reusing a rotated refresh token triggers theft detection and revokes the entire session. For DPDP compliance, /me/export exports user data and /me/delete anonymizes PII and frees the phone number while preserving tax and invoice order records intact.',
  },
  {
    id: 'rm-discovery-pricing',
    projectId: 'radiaant-mart',
    projectTitle: 'Radiaant Mart',
    section: 'Adaptive Mobile UI, Search & B2B/B2C PricingService',
    keywords: ['mobile', 'adaptive', 'search', 'meilisearch', 'pg_trgm', 'fuzzy', 'pricing', 'paise', 'quote', 'rfq', 'b2b tier', 'moq', 'pack size', 'flash sale', 'coupon', 'pincode'],
    content:
      'Discovery & Pricing: The frontend detects phone viewports (src/mobile/device.js) and swaps in mobile-specific screens (sticky search header, bottom tab bar, swipe galleries, fullscreen 360° modal, bottom-sheet filters/checkout) without changing desktop views. Catalog search queries Meilisearch when configured and falls back to PostgreSQL GIN trigram (pg_trgm) fuzzy search. PricingService computes all money in integer paise (preventing floating-point rounding bugs) in strict priority order: Accepted Quote Price -> B2B Tier Price (+ MOQ / Pack Size validation) -> Flash / Storewide Sale Price -> Retail Price, followed by single-use rotating coupon validation and pincode-based shipping rules.',
  },
  {
    id: 'rm-flash-sale',
    projectId: 'radiaant-mart',
    projectTitle: 'Radiaant Mart',
    section: 'Concurrency-Safe Flash Sale & No-Oversell Checkout',
    keywords: ['flash sale', 'oversell', 'concurrency', 'race condition', 'redis', 'lua', 'salegate', 'stock', 'reserved', 'on_hand', 'check constraint', 'idempotency', 'razorpay', 'webhook', 'expired', 'refund'],
    content:
      'No-Oversell Flash Sale & Checkout Flow: Adding to cart checks live availability without locking stock so shoppers cannot hoard units. On POST /checkout (with Idempotency-Key), flash-sale items hit an atomic Redis Lua gate (SaleGate) first to enforce unitsAllocated and perCustomerLimit before touching PostgreSQL. Inside a PostgreSQL transaction, stock_levels is updated (reserved = reserved + qty) guarded by a database CHECK (reserved <= on_hand) constraint, creating time-bound stock_reservations (10 min normal, extended on payment start). During POST /checkout/:id/pay, pincode serviceability and COD eligibility are pre-validated before opening Razorpay (or FakeProvider in dev, or instant COD). Recovery combines client verification (/verify), deduplicated Razorpay webhooks (webhook_events), and a worker expiry sweeper (expireDue) that checks Razorpay before releasing expired holds—converting late payments into orders if stock remains or auto-refunding if sold out.',
  },
  {
    id: 'rm-orders-outbox-gst',
    projectId: 'radiaant-mart',
    projectTitle: 'Radiaant Mart',
    section: 'Multi-Seller Split, Outbox, GST Invoices & Partner Payouts',
    keywords: ['order split', 'orderwriter', 'multi-seller', '1p', '3p', 'outbox', 'worker', 'socket.io', 'gst', 'invoice', 'pdf', 'cgst', 'sgst', 'igst', 'tcs', 'tds', '194-o', 'payout', 'returns', 'upi'],
    content:
      'Order Splitting, Outbox & Settlement: OrderWriter splits mixed 1P (Radiaant) and 3P Partner carts into one order per vendor within a single atomic DB transaction, proportionally allocating discounts, shipping fees, and inclusive CGST/SGST/IGST. The Transactional Outbox pattern inserts events (order.placed, stock.changed, order.status_changed) into outbox_events in the same DB transaction; the Worker dispatches them asynchronously to Socket.IO rooms (vendor:<id>, order:<no>, user:<id>), Meilisearch, and notifications. As orders progress (placed -> confirmed -> packed -> shipped -> out_for_delivery -> delivered), gapless financial-year GST invoices (RM/YY-YY/000001) are generated as A4 PDFs alongside packing/shipping labels. Category-level return windows govern refunds/replacements (including manual UPI tracking for COD returns), and partner payouts (Commission, GST on Commission, CGST TCS, 194-O TDS) stay on_hold until the return window closes.',
  },
  {
    id: 'rm-scale',
    projectId: 'radiaant-mart',
    projectTitle: 'Radiaant Mart',
    section: 'Scale, Connection Pooling & Security (10k Concurrent Users)',
    keywords: ['scale', 'lakh', 'indexing', 'gin', 'btree', 'pagination', 'useserverpaging', 'kpi', 'cache', 'prometheus', 'health', 'ready', 'k6', 'load test', 'seeder', '10000', 'pgbouncer', 'aes-256', '50ms'],
    content:
      'Scale & Security: Tested with k6 for 10,000 concurrent users; reduced 2,000+ app connections down to 60 PostgreSQL connections with PgBouncer transaction pooling, and added sub-50ms typo-tolerant Meilisearch across 10,00,000+ products with pg_trgm fallback. Includes GIN trigram and B-tree queue indexes, 30-second cached admin KPIs, server-side debounced pagination, AES-256 encryption for sellers\' bank details, Argon2id password hashing, rotating refresh tokens, and 2-step login for staff.',
  },
  // Radiaant Meet chunks
  {
    id: 'meet-web',
    projectId: 'radiaant-meet',
    projectTitle: 'Radiaant Meet',
    section: 'WebRTC Web Client, LiveKit & Data Channels',
    keywords: ['radiaant meet', 'webrtc', 'livekit', 'video conferencing', 'next.js', 'react', 'render', 'token server', 'google meet', 'virtual background', 'chat', 'whiteboard', 'captions', 'spotlight', 'sfu'],
    content:
      'Radiaant Meet (Full Stack Developer, Feb 2026 – Present) is a video meeting app for Web and Android built on LiveKit as the core WebRTC SFU engine. Sahil built and maintained the React/Next.js web client and Node.js/Express token server deployed on Render, led a feature gap-analysis against Google Meet (device selectors, virtual backgrounds, persistent chat history for late joiners, and pin-to-spotlight), and owned LiveKit data-channel protocols for chat, reactions, hand-raise, whiteboard, and live captions. He also evaluated LiveKit Cloud limits vs. self-hosting the open-source SFU.',
  },
  {
    id: 'meet-security-android',
    projectId: 'radiaant-meet',
    projectTitle: 'Radiaant Meet',
    section: 'Content Protection & Android Native Pipeline',
    keywords: ['android', 'react native', 'screen share', 'recording', 'custom video source', 'flag_secure', 'watermark', 'content protection', 'audit', 'role'],
    content:
      'In Radiaant Meet, Sahil delivered content protection with capture deterrents and rotating watermark overlays (name, email, timestamp) backed by server-trusted roles and audit logging. On Android (bare React Native), he redesigned the capture pipeline into a custom WebRTC video source to resolve a screen-share/recording conflict, and implemented FLAG_SECURE with dynamic role switching.',
  },
  // Trackify
  {
    id: 'trackify-core',
    projectId: 'trackify',
    projectTitle: 'Trackify (FOS)',
    section: 'Field Officer Tracking, Live GPS & Reports',
    keywords: ['trackify', 'fos', 'field officer', 'gps', 'socket.io', 'map', 'super admin', 'hod', 'team lead', 'reimbursement', 'excel', 'attendance', 'trip'],
    content:
      'Trackify (FOS) is a field officer trip tracking system built with React (Vite, Tailwind) and Socket.IO. Sahil built the role-based admin portal for Super Admin, HOD, and Team Lead (hierarchy, onboarding, trip history), implemented live GPS tracking streaming field officers onto a real-time map via Socket.IO, and built attendance, trip, and collection reports with per-km reimbursement rates plus bulk Excel import for daily target lists.',
  },
  // PIVC
  {
    id: 'pivc-core',
    projectId: 'pivc',
    projectTitle: 'PIVC',
    section: 'Insurance Video Verification, Face-Match & QA',
    keywords: ['pivc', 'insurance', 'video verification', 'fraud', 'qa', 'face-api', 'face match', 'fiu', 'mis', 'multi-tenant', 'postgresql'],
    content:
      'PIVC is a team-built, multi-tenant insurance video verification and fraud-detection platform (React/Vite, Node.js/Express, PostgreSQL). Sahil built the Video Verification workflow (updated questionnaires, auto-filled Final Observation, gated "Send to QA" flow, "Submitted By" tracking), reworked the face-api.js face-match flow to run on finalized photos with manual deletion of poor captures, and built the QA dashboard (case assignment, "QA Verified" status, print-ready report), FIU mail logs with MIS export columns, and a "My Cases" filter.',
  },
  // MangoBox
  {
    id: 'mangobox-core',
    projectId: 'mangobox',
    projectTitle: 'MangoBox',
    section: 'React Native Ordering App, Redux Toolkit & 10-Table PostgreSQL Schema',
    keywords: ['mangobox', 'mango', 'react native', 'typescript', 'redux', 'redux toolkit', 'react navigation', 'postgresql', 'mobile', 'customer', 'vendor', 'admin', 'cart', 'orders', 'favorites', '10 tables'],
    content:
      'MangoBox is a React Native (CLI) + TypeScript mango ordering mobile application with 3 roles (Customer, Vendor, Admin), each with its own dedicated dashboard and navigation screens. Sahil managed client state for cart, orders, favorites, and vendor products using Redux Toolkit and React Navigation, and designed the 10-table PostgreSQL database along with the end-to-end order flow where a customer places an order, the vendor updates its status, and the customer tracks it.',
  },
  // Additional projects & profile
  {
    id: 'profile-skills-edu',
    projectId: 'profile',
    projectTitle: 'Profile, Skills & Education',
    section: 'Background, Stack, Education & Certifications',
    keywords: ['sahil', 'makwana', 'pune', 'radiaant captive', 'experience', 'skills', 'education', 'bca', 'mca', 'nptel', 'cloud', 'iit kharagpur', 'contact', 'email', 'github', 'linkedin', 'resume', 'typescript', 'javascript', 'redux', 'k6', 'supabase', 'netlify', 'contabo', 'razorpay', 'languages'],
    content:
      'Sahil Makwana is a Full Stack Developer with 10+ months of experience based in Pune, working at Radiaant Captive India Pvt. Ltd. (Feb 2026 – Present). Frontend: React.js, Vite, Tailwind CSS, JavaScript, TypeScript, HTML, CSS, Redux Toolkit. Backend: Node.js, Express.js, REST APIs. Database & Cache: PostgreSQL, Redis, Supabase. Real-time: WebRTC, LiveKit, Socket.IO. Mobile: React Native (CLI). DevOps & Tools: Git, GitHub, k6, Render, Netlify, Contabo. Other: Razorpay, face-api.js, AI-assisted development. Education: MCA from Sinhgad Institute of Management (SIOM), Pune (SPPU, 2024–2026, CGPA: 7.62), BCA from MES Garware College of Commerce, Pune (2021–2024, CGPA: 8.05), and Cloud Computing (Elite) from NPTEL, IIT Kharagpur (2026). Languages: English, Hindi, Gujarati, Marathi.',
  },
];
