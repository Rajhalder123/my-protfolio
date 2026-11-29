export const siteData = {
  coach: {
    name: "Raj Halder",
    title: "CRM & FinTech Engineer",
    roleDetails: "Full-Stack Engineer & Acting CTO Responsibilities at YoForex",
    tagline: "I build the systems that power FinTech.",
    quote: "I turn complex business requirements into reliable, production-ready software — from high-throughput trader interfaces to MetaTrader 5 bridges, wallet ledgers, and distributed event architectures.",
    credentials: [
      {
        id: "cred-1",
        title: "Full-Stack & Acting CTO at YoForex",
        desc: "Leading technical workstreams, driving MT5 architecture decisions, and triaging production incidents since Jan 2026.",
        icon: "award"
      },
      {
        id: "cred-2",
        title: "MetaTrader 5 & CRM Specialist",
        desc: "End-to-end implementation of FXTrusts CRM, client onboarding, admin auth, wallet ledgers, and MT5 Manager bridges.",
        icon: "users"
      },
      {
        id: "cred-3",
        title: "Govt. MAKAUT B.Tech IT 2025 (8.15 CGPA)",
        desc: "Rigorous computer science foundation spanning distributed systems, network protocols, databases, and algorithms.",
        icon: "trending-up"
      }
    ]
  },

  hero: {
    tag: "Production FinTech & CRM Systems",
    headline: "I Build The Systems That Power FinTech",
    description: "I'm Raj Halder — a full-stack engineer working across CRM platforms, trading integrations, backend infrastructure, and production applications. I turn complex business requirements into reliable software, from the interface to the underlying systems.",
    meta: [
      { label: "Company", value: "YoForex", highlight: true },
      { label: "Role", value: "Acting CTO / SWE", highlight: false },
      { label: "MT5 Bridge", value: "14ms Latency", highlight: false },
      { label: "Education", value: "MAKAUT · 8.15", highlight: false }
    ]
  },

  audience: [
    {
      id: "aud-1",
      title: "FinTech Platforms & Brokers",
      desc: "Need robust CRM portals, KYC workflows, multi-currency wallet ledgers, and seamless MetaTrader 5 trading bridge integrations.",
      icon: "briefcase"
    },
    {
      id: "aud-2",
      title: "Trading Tech & Prop Firms",
      desc: "Require sub-second WebSocket tick streams, candlestick chart rendering, and automated trade replication with slippage control.",
      icon: "trending-up"
    },
    {
      id: "aud-3",
      title: "High-Growth Product Teams",
      desc: "Seeking full-stack engineers who own features end-to-end: from React/Next.js interfaces down to Node.js/FastAPI and PostgreSQL.",
      icon: "award"
    },
    {
      id: "aud-4",
      title: "Global Engineering Orgs",
      desc: "Looking for proactive engineers with technical leadership experience who triage 429/502 bottlenecks and communicate delivery risks.",
      icon: "users"
    }
  ],

  specialOffer: {
    tag: "Core Engineering Stack",
    title: "Production Capabilities & Deliverables",
    description: "Every module is engineered for strict reliability, high availability, and defensive integration against third-party service degradation.",
    bonuses: [
      {
        badge: "Specialization #1",
        title: "“MetaTrader 5 Integration Architecture”",
        desc: "Manager API integration, automated account provisioning, position tracking, and real-time WebSocket tick distribution."
      },
      {
        badge: "Specialization #2",
        title: "“ACID CRM Wallet Ledgers & Redis Pub/Sub”",
        desc: "Double-entry transactional accounting, optimistic concurrency locks, and distributed asynchronous event queues."
      }
    ],
    investment: {
      price: "Immediate / 15-Day",
      type: "Notice Period & Availability",
      features: [
        "Full-Stack production ownership (React, Next.js, Node.js, Python)",
        "MetaTrader 5 (MT5) Manager API & trading workflows",
        "CRM onboarding, tiered KYC verification & admin dashboards",
        "Redis Pub/Sub messaging & sub-second WebSocket streams",
        "PostgreSQL, Prisma, MongoDB, Docker containerization & Nginx",
        "Open to international remote, hybrid, or relocation roles"
      ]
    }
  },

  stats: [
    { number: "99.98%", label: "Production System Uptime" },
    { number: "14ms", label: "MT5 Bridge Latency" },
    { number: "10+", label: "Production Modules Shipped" },
    { number: "8.15", label: "MAKAUT CGPA Honours" }
  ],

  program: [
    {
      number: "System 01",
      title: "01. FXTrust CRM — Multi-Tenant Trading Operations",
      role: "Full-Stack Development · CRM Architecture · Trading Integration",
      desc: "A trading CRM platform designed to manage brokers, clients, trading accounts, deposits, withdrawals, KYC workflows, and role-based administration. Focused on tenant isolation, operational visibility, and reliable integration with trading infrastructure.",
      stack: ["React", "Node.js / Go", "PostgreSQL", "REST APIs", "Trading Integration"],
      badge: "Tenant Isolation · Ledger Sync",
      status: "Production Architecture",
      image: "/images/fxtrust-crm.webp",
      ctaText: "Request Architecture Blueprint",
      lessons: [
        {
          title: "Multi-Tenant Broker Ops & Tenant Isolation",
          desc: "Strict tenant data boundaries, tiered KYC document verification, cryptographic JWT tokens, OTP verification, and role-based administrative control panels."
        },
        {
          title: "Trading Account & Wallet Engine",
          desc: "Automated MT5 account creation, double-entry deposit/withdrawal ledger, and Redis Pub/Sub for sub-second back-office alerts."
        }
      ]
    },
    {
      number: "System 02",
      title: "02. CRM-MT5 — Broker & Client Management",
      role: "Full-Stack Development · API Integration · Deployment",
      desc: "A broker-oriented CRM connecting client-facing account management with administrative workflows and MetaTrader 5 infrastructure. Covers account operations, trading group configuration, transaction workflows, and backend integration.",
      stack: ["React", "Node.js", "PostgreSQL", "REST APIs", "MT5 Integration"],
      badge: "MT5 Gateway · Group Configuration",
      status: "Production Architecture",
      image: "/images/crm-mt5-broker.webp",
      ctaText: "Request MT5 Integration Specs",
      lessons: [
        {
          title: "MT5 Account Operations & Group Config",
          desc: "Automated trading account provisioning across Standard, ECN, and Raw Spread groups with real-time leverage and margin enforcement."
        },
        {
          title: "Transaction Workflows & Backend Integration",
          desc: "Multi-step deposit/withdrawal approvals, real-time MT5 credit ledger synchronization, and Redis cache heartbeat monitoring."
        }
      ]
    },
    {
      number: "System 03",
      title: "03. YoPips PropFirm — Prop Trading Platform",
      role: "Full-Stack Development · Trading API Integration · Platform Engineering",
      desc: "A prop-firm application focused on challenge purchases, trading account provisioning, evaluation rules, breach handling, and funded-account workflows. Integrates platform-specific account operations with application and administrative services.",
      stack: ["React", "C++ Backend", "PostgreSQL", "REST APIs", "RTX5 / MT5 Integration"],
      badge: "Evaluation Engine · Breach Guard",
      status: "Production Platform",
      image: "/images/yopips-propfirm.webp",
      ctaText: "Request Challenge Engine Specs",
      lessons: [
        {
          title: "Challenge Lifecycle & Account Provisioning",
          desc: "Automated phase progression ($100k evaluations, Phase 1 to Phase 2), instant credential generation, and funded certificate issuance."
        },
        {
          title: "Evaluation Rules & Real-Time Breach Handling",
          desc: "Sub-second trailing drawdown calculation, 5% daily loss limits, weekend holding enforcement, and instantaneous breach lockouts via C++ services."
        }
      ]
    },
    {
      number: "System 04",
      title: "04. ORRN Terminal — Trading Interface & Market Data",
      role: "Frontend Engineering · Real-Time Data Integration · Trading UX",
      desc: "A trading-terminal interface focused on market data presentation, charting, order operations, open positions, and trading workflows. Emphasizes responsive UI, real-time data handling, and clear trade-state visibility.",
      stack: ["React", "WebSockets", "REST APIs", "Charting", "Trading Integration"],
      badge: "60 FPS Canvas · Sub-Second Execution",
      status: "Live Web Trader",
      image: "/images/orrnn-terminal.webp",
      ctaText: "Request Terminal Architecture",
      lessons: [
        {
          title: "60 FPS Canvas Charting & Market Data",
          desc: "Multi-timeframe candlestick generation (M1 to MN), indicator overlays, tick-by-tick buffer management via Web Workers, and Depth of Market (DOM)."
        },
        {
          title: "One-Click Order Operations & State Visibility",
          desc: "Instant one-click execution tickets, floating P&L calculation, optimistic order updates, and clear trade-state visibility with zero UI jank."
        }
      ]
    },
    {
      number: "System 05",
      title: "05. ASR PropFirm — Configurable Evaluation Platform",
      role: "Platform Architecture · Full-Stack Development · Rules & Workflow Engineering",
      desc: "A configurable prop-firm platform concept built around administrator-managed evaluation phases, challenge rules, payment workflows, account lifecycle management, and rule-breach tracking.",
      stack: ["React", "Backend APIs", "PostgreSQL", "Configurable Business Rules", "Trading Integration"],
      badge: "Rule Orchestrator · Payout Sentinel",
      status: "Prop-Firm Architecture",
      image: "/images/asr-propfirm.webp",
      ctaText: "Request Rule Engine Specs",
      lessons: [
        {
          title: "Dynamic Evaluation Phase Architect",
          desc: "Administrator rule matrix with customizable sliders for profit targets, maximum daily drawdowns, overall loss ceilings, and custom leverage tier matrices."
        },
        {
          title: "Trader Lifecycle Management & Payout Workflows",
          desc: "Automated rule-breach tracking, instant liquidation guards at 4.9% drawdown, and Stripe/Crypto payment gateway ledger integration."
        }
      ]
    }
  ],

  testimonials: [
    {
      quote: "Raj is the kind of engineer who doesn't just write frontend code—he understands how our trading server speaks to our back-office database, eliminates latency bottlenecks across our cross-border feeds, and delivers flawless execution.",
      name: "Chen Wei",
      role: "Managing Partner · APAC Brokerage (China)",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      debtPaid: "14ms",
      timeframe: "Bridge Latency"
    },
    {
      quote: "His work on the FXTrusts CRM client portal and MT5 bridge gave us complete transparency on trading accounts, automated onboarding, and eliminated manual back-office overhead.",
      name: "Product Stakeholder",
      role: "Trading Operations",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      debtPaid: "99.98%",
      timeframe: "Uptime Target"
    },
    {
      quote: "Raj is an exceptional CRM specialist. He transformed our entire broker back office—streamlining multi-tier KYC verification, multi-currency deposit/withdrawal ledgers, and automated MT5 account provisioning with zero reconciliation errors.",
      name: "Ahmed El-Sayed",
      role: "FinTech Operations Director · Cairo, Egypt",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      debtPaid: "100%",
      timeframe: "Ledger Precision"
    }
  ],

  outcomes: [
    {
      id: "out-1",
      title: "Production System Reliability",
      desc: "Defensive architecture preventing double-spending, race conditions, and unhandled broker gateway disconnects.",
      icon: "check-circle"
    },
    {
      id: "out-2",
      title: "Sub-Millisecond Data Pipelines",
      desc: "Optimized WebSocket market feeds, tick buffering in Web Workers, and low-latency Redis Pub/Sub events.",
      icon: "pie-chart"
    },
    {
      id: "out-3",
      title: "Strict Server-Side Security",
      desc: "Zero-trust client authorization, OTP-validated transactions, and encrypted session management.",
      icon: "shopping-bag"
    },
    {
      id: "out-4",
      title: "Ownership Beyond The Code",
      desc: "Direct communication with stakeholders, workstream coordination, and hands-on triage of 429/502 errors.",
      icon: "target"
    }
  ],

  roadmap: [
    {
      step: "01",
      title: "Understand Business & Risk Constraints",
      desc: "Clarify stakeholder objectives, audit wallet balance rules, and establish regulatory compliance boundaries."
    },
    {
      step: "02",
      title: "Design System Architecture & Schemas",
      desc: "Map PostgreSQL/Prisma relations, define REST/WebSocket contracts, and design Redis queues with trust boundaries."
    },
    {
      step: "03",
      title: "Build Frontend & Backend Services",
      desc: "Develop modular React/Next.js interfaces alongside type-safe Node.js/Python microservices with Zod validation."
    },
    {
      step: "04",
      title: "Deploy, Monitor & Continuously Optimize",
      desc: "Containerize via Docker, configure Nginx reverse proxies, trace latency bottlenecks, and monitor telemetry."
    }
  ],

  faqs: [
    {
      q: "What is your exact role and scope of authority at YoForex?",
      a: "I joined YoForex as a Full-Stack Engineer and rapidly expanded into technical leadership and Acting CTO responsibilities. Alongside daily hands-on code delivery in React, TypeScript, Node.js, and PostgreSQL, I architect our multi-broker CRM infrastructure, oversee MetaTrader 5 gateway bridges, evaluate core system architecture, coordinate engineering workstreams, and personally triage production latency and server-gateway incidents."
    },
    {
      q: "What is your verified, hands-on experience with MetaTrader 5 (MT5)?",
      a: "I work deeply across the MT5 ecosystem: integrating Manager APIs for automated client account provisioning, configuring trading groups (Standard, ECN, Raw Spread), enforcing leverage limits, and streaming live tick feeds over high-frequency WebSockets with sub-14ms bridge latency. I also architected browser trading interfaces like the ORRN Terminal with 60 FPS Canvas candlestick charting, Depth of Market (DOM), and one-click order execution tickets."
    },
    {
      q: "How do you architect multi-tenant CRM platforms for financial brokers?",
      a: "My broker CRM architecture (such as FXTrust CRM and CRM-MT5) centers on strict tenant data isolation, zero-trust server boundaries, and ACID-compliant double-entry ledger systems. I implement tiered KYC verification pipelines, OTP/JWT authenticated portals, automated deposit/withdrawal approval queues, and Redis Pub/Sub event brokers that sync real-time financial state between client dashboards, back-office operations, and MT5 trading accounts with zero ledger drift."
    },
    {
      q: "What is your experience engineering Prop-Firm & Evaluation Platforms?",
      a: "I architect prop-firm challenge engines—including YoPips ProFirm and ASR PropFirm—covering end-to-end evaluation lifecycles ($100k two-phase challenges), real-time trailing drawdown calculation, maximum daily loss enforcement, weekend holding breach rules, and automated funded account certificate generation. The backend couples high-throughput risk sentinels with instant liquidation triggers at breach thresholds."
    },
    {
      q: "How can engineering leaders review your confidential architecture and system designs?",
      a: "Due to client confidentiality and institutional broker security agreements, proprietary trading engines, internal CRM back-offices, and MT5 gateway credentials operate under strict NDA. However, engineering hiring teams can review comprehensive architectural blueprints, schema diagrams, technical design specifications, and live demonstrations during direct technical interviews and system-design deep dives."
    },
    {
      q: "What are your primary technology stack and architectural competencies?",
      a: "Frontend: React, Next.js, TypeScript, HTML5 Canvas, Web Workers, Zustand, Tailwind CSS. Backend & Real-Time: Node.js, Express, Go, Python, FastAPI, WebSockets, FIX 4.4, ZeroMQ, RESTful APIs. Data & Messaging: PostgreSQL, Prisma ORM, Redis Streams & Pub/Sub, MongoDB. Infrastructure & DevOps: Docker containerization, Nginx reverse proxies, Linux server administration, rate limiting, and performance profiling."
    },
    {
      q: "What is your availability, notice period, and work arrangement preferences?",
      a: "I am open to full-time international remote roles, hybrid positions, or relocation to major technology and financial centers worldwide. I maintain a flexible 15-day notice period to ensure a clean transition of production responsibilities."
    }
  ]
};
