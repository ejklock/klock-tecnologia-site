import type { Dictionary } from "./pt";

export const en: Dictionary = {
  meta: {
    title: "Klock Tecnologia | Legacy Laravel, PHP & React/Next maintenance and modernization",
    description:
      "White-label partner for agencies: maintenance, modernization, integrations and proactive security for legacy Laravel, PHP and React/Next systems.",
  },
  nav: {
    label: "Main navigation",
    menu: "Menu",
    services: "Services",
    security: "Security",
    products: "Products",
    openSource: "Open source",
    relent: "Relent",
    about: "About",
    contact: "Contact",
    cta: "Talk to us",
    language: "Language",
    home: "Klock Tecnologia — home",
  },
  hero: {
    strip: ["Klock Tecnologia", "Est. 2020", "Cuiabá, BR", "Brazil · USA"],
    title: "Legacy Laravel, PHP & React/Next systems — maintained, modernized and proactively secured.",
    subtitle:
      "We are the white-label senior partner agencies and software consultancies call when a client production system can't go down and can't stand still. Complex API integrations, institutional portals, security hardening — invisible to your clients, in your time zone.",
    primary: "Book a call",
    primarySubject: "Legacy system — intro call",
    secondary: "See services",
    spec: {
      title: "Spec sheet",
      file: "klock.spec",
      rows: [
        { key: "Stack", value: "Laravel · PHP · React/Next · Node/NestJS · AWS" },
        { key: "Specialty", value: "Legacy · API integrations · Proactive security" },
        { key: "Infra", value: "Docker · CI/CD pipelines · Repeatable deploys" },
        { key: "Experience", value: "10+ years with PHP/Laravel and TypeScript/JavaScript" },
        { key: "Proof", value: "13+ public LinkedIn recommendations" },
        { key: "Model", value: "White-label agency partner · UTC−3, US overlap" },
        { key: "Response", value: "Within 1 business day" },
      ],
      now: "Now",
      clocks: { saoPaulo: "SAO", newYork: "NYC", portland: "PDX", lisbon: "LIS" },
    },
  },
  services: {
    label: "Services",
    title: "Legacy, integrations and security — without downtime drama.",
    intro:
      "Production systems for global brands and large companies in the US and Brazil, always through partners and always discreet. Our own product (Relent) and open-source tools round out the proof.",
    items: [
      {
        title: "Legacy maintenance & support",
        text: "Fixes, version and dependency upgrades, tests and continuous evolution for systems that can't go down.",
        tagsLabel: "Areas",
        tags: ["Laravel", "PHP / CodeIgniter", "React/Next", "Ongoing support"],
      },
      {
        title: "API integrations",
        text: "Complex logic between systems, queues and messaging, GraphQL and REST — without breaking what works.",
        tagsLabel: "Technologies",
        tags: ["REST APIs", "GraphQL", "RabbitMQ", "NestJS"],
      },
      {
        title: "Proactive security",
        text: "Vulnerability fixes, security reports and validation with deterministic tools + AI, before the incident.",
        tagsLabel: "Areas",
        tags: ["Vulnerabilities", "Patches", "Reports", "Hardening"],
      },
      {
        title: "Institutional portals",
        text: "Maintenance and evolution of corporate portals, with or without a CMS: content, performance, security and integrations.",
        tagsLabel: "Focus",
        tags: ["CMS", "Performance", "Technical SEO"],
      },
      {
        title: "Gradual modernization",
        text: "Out of legacy without a risky rewrite and without downtime: small, reversible, tested steps.",
        tagsLabel: "Areas",
        tags: ["Upgrades", "Refactoring", "Tests"],
      },
      {
        title: "Docker & CI/CD pipelines",
        text: "We create and maintain Docker environments and build, test and deploy pipelines — a predictable, repeatable path from commit to production on every project.",
        tagsLabel: "Areas",
        tags: ["Docker", "CI/CD", "Deploys", "Automation"],
      },
    ],
  },
  security: {
    label: "Security",
    title: "Security built into engineering, not bolted on.",
    intro:
      "Secure code review, vulnerability identification and remediation, and patch validation — across the products we build and the client systems we maintain under contract.",
    items: [
      {
        title: "Secure development",
        text: "Secure defaults from the first commit: code review, dependency management and continuous checks for known vulnerabilities in the pipeline.",
        tagsLabel: "Practices",
        tags: ["Code review", "Dependencies", "CI"],
      },
      {
        title: "Vulnerability identification and remediation",
        text: "Dependency and code scanning, triage by severity and fixes with patch validation and tests before shipping.",
        tagsLabel: "Areas",
        tags: ["OSV / CVE", "Triage", "Patch validation"],
      },
      {
        title: "Hardening and response",
        text: "Configuration hardening, secrets management and response to security alerts, with a dedicated point of contact.",
        tagsLabel: "Areas",
        tags: ["Hardening", "Secrets", "LGPD"],
      },
    ],
    tools: {
      label: "Open security tooling",
      text: "We publish what we use every day:",
      repos: [
        {
          name: "deep-health",
          text: "OSV/CVE scanning with safe dependency updates and test-backed validation.",
        },
        {
          name: "claude-secret-mask",
          text: "Masks secrets before they reach the model.",
        },
      ],
    },
  },
  products: {
    label: "Products",
    title: "Products we build and maintain.",
    intro: "Besides client projects, we build our own products: the same rigor, applied to our own problems.",
    status: "In development",
    tagline: "An AI agent that follows up on pending tasks for you.",
    text: "Reschedule an appointment, chase a quote, request a document. Relent talks to the other party, follows up politely for days and checks back with you when it's resolved, or when it needs your decision.",
    cta: "Discover Relent",
    steps: [
      { title: "You describe it", text: "What you need and from whom, in plain language." },
      { title: "You confirm", text: "It becomes a task with a clear goal. Nothing starts without your OK." },
      { title: "It talks and follows up", text: "Reads every reply and tries again at the right interval." },
      { title: "It finishes or calls you", text: "Stops when it is resolved. Tells you if it needs you." },
    ],
  },
  openSource: {
    label: "Open source",
    title: "Open tools for AI-assisted engineering.",
    intro: "Plugins, skills and CLIs we use every day with Claude Code, Pi and coding agents, published on GitHub.",
    profile: "github.com/ejklock",
    repos: {
      "living-docs-skill": {
        description:
          "Agent skill that keeps project documentation alive: constitution, ADRs, PRDs and Mermaid diagrams, with no drift.",
        tags: ["Agent skill", "Claude Code", "Cursor"],
      },
      "claude-code-mode": {
        description:
          "Code mode for Claude Code: the model writes a single script that calls the session's tools, and only the result comes back.",
        tags: ["Claude Code", "Tokens"],
      },
      "claude-mermaid-render": {
        description:
          "Plugin that renders Mermaid diagrams in the transcript: colored Unicode cards in the terminal, native SVG on desktop.",
        tags: ["Claude Code", "Mermaid"],
      },
      "claude-usage-mod": {
        description: "Status bar above the prompt: cache, tokens, cost and 5h/7d limits with countdown and forecast.",
        tags: ["Claude Code", "Observability"],
      },
      "claude-cache-statusline": {
        description: "Rust status line: accumulated tokens, cache, cost, active MCPs and tokens per second.",
        tags: ["Rust", "Claude Code"],
      },
      "pi-claude-hooks": {
        description: "Runs hooks written in Claude Code's settings.json format inside the Pi agent, with matching behavior.",
        tags: ["Pi", "Hooks"],
      },
      "jira-cli": {
        description: "CLI to browse and read Jira Cloud from the terminal, in a single Rust binary.",
        tags: ["Rust", "CLI"],
      },
      "active-collab-cli": {
        description: "Cross-platform CLI for self-hosted ActiveCollab (REST API v1): query tasks from the terminal.",
        tags: ["CLI", "ActiveCollab"],
      },
      "docker-php-env-generate": {
        description: "Generates ready-to-use Docker Compose environments for PHP applications in minutes.",
        tags: ["PHP", "Docker"],
      },
    },
  },
  experience: {
    label: "Experience",
    title: "Recent experience, anonymized by design.",
    intro:
      "End clients are never named — discretion is part of the service. What we can show is the kind of system, the stack and the work done, including Docker and CI/CD pipelines improved on each one.",
    items: [
      {
        title: "Global athletic brand",
        text: "Production platform with evolutionary maintenance, security and content blocks.",
        tagsLabel: "Stack",
        tags: ["Laravel", "Next.js"],
      },
      {
        title: "US self-storage company",
        text: "Website and CMS takeover with complex integrations, switching engineering teams without losing momentum.",
        tagsLabel: "Stack",
        tags: ["Laravel", "React", "API integrations"],
      },
      {
        title: "Loyalty club for a large Brazilian industrial group",
        text: "Microservices and evolution of a production loyalty platform.",
        tagsLabel: "Stack",
        tags: ["NestJS", "GraphQL + REST", "React", "RabbitMQ"],
      },
      {
        title: "Database-driven legacy application",
        text: "Legacy system with critical integrations and a modernized QuickBooks Desktop integration.",
        tagsLabel: "Stack",
        tags: ["PHP", "CodeIgniter", "Integrations"],
      },
    ],
  },
  testimonials: {
    label: "Recommendations",
    title: "Recommended by the people who hired us.",
    intro:
      "Excerpts from public LinkedIn recommendations, attributed by role and company type only — no people or companies named.",
    items: [
      {
        quote:
          "Evaldo got up to speed almost immediately. We were able to switch engineering teams without losing any development momentum.",
        attribution: "Technical Product Manager, US self-storage company",
      },
      {
        quote:
          "He was able to onboard, get the code base into shape, and help our client deliver on a huge backlog of tasks.",
        attribution: "Software Delivery Manager, US software consultancy",
      },
      {
        quote:
          "He shipped stable, well-tested code. Evaldo is a great senior-level engineer with a systems-design mindset.",
        attribution: "Development manager, US software consultancy",
      },
    ],
    linkLabel: "See all recommendations on LinkedIn",
  },
  audit: {
    label: "Start small",
    title: "Legacy technical & security audit.",
    text: "A lean report with prioritized risks, quick wins and an evolution plan. Fixed price, short timeline — and you decide the next steps with the report in hand.",
    cta: "Request an audit",
    ctaSubject: "Legacy technical & security audit",
  },
  process: {
    label: "How we work",
    title: "Direct contact, written scope, staged delivery.",
    stepPrefix: "STEP",
    steps: [
      {
        title: "Direct conversation",
        text: "You talk to the engineer who writes the code. No account-manager layer.",
      },
      {
        title: "Written proposal",
        text: "Scope and price agreed before we start. No surprises.",
      },
      {
        title: "Staged delivery",
        text: "Partial deliveries with a report of what changed in each one.",
      },
    ],
  },
  clients: {
    label: "Clients",
    strip: "Clients served directly or through embedded teams",
    regions: "BR · US",
  },
  about: {
    label: "About",
    title: "A small consultancy, by choice.",
    text: "Klock was founded in 2020 in Cuiabá, Brazil. We act as a senior white-label partner for agencies and software consultancies in Brazil and the United States, maintaining and modernizing their clients' systems — clear code, agreed deadlines, total discretion.",
    facts: [
      { key: "Experience", value: "10+ years" },
      { key: "Founded", value: "2020" },
      { key: "Based in", value: "Cuiabá, MT" },
      { key: "Serving", value: "BR · US" },
    ],
  },
  founder: {
    eyebrow: "Founder",
    name: "Evaldo Klock",
    alt: "Evaldo Klock, founder of Klock Tecnologia",
    role: "Senior software engineer",
    bio: "10+ years building web platforms and distributed systems with Node.js, NestJS, TypeScript, PHP/Laravel and AWS. Works with clients in Brazil and the United States and leads the development of Relent.",
    links: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
    },
  },
  contact: {
    label: "Contact",
    title: "Tell us what's slowing your client's system down.",
    text: "We reply within one business day, in English or Portuguese.",
    clocks: { saoPaulo: "SÃO PAULO", newYork: "NEW YORK", portland: "PORTLAND", lisbon: "LISBON" },
  },
  skipLink: "Skip to content",
  footer: {
    label: "Footer",
    tagline: "Maintenance, modernization and proactive security for legacy systems, for agencies and companies in Brazil and the US.",
    navigation: "Navigation",
    social: "Social",
    rights: "All rights reserved.",
  },
  notFound: {
    code: "Error 404",
    title: "Page not found.",
    text: "The address may have changed or no longer exists.",
    back: "Back to home",
    relent: "Discover Relent",
  },
  relent: {
    meta: {
      title: "Relent | An AI agent that follows up for you",
      description:
        "Relent is an AI agent that talks to service providers for you until the pending task is resolved.",
    },
    breadcrumb: "Breadcrumb",
    title: "An AI agent that follows up on pending tasks for you.",
    subtitle:
      "You say what you need. Relent talks to the other party and follows up politely until it's resolved, or until it needs you.",
    waitlist: "Join the waitlist",
    waitlistSubject: "Relent waitlist",
    panel: {
      title: "Typical requests",
      file: "relent.tasks",
      tasks: [
        "Reschedule an appointment",
        "Chase a quote from the repair shop",
        "Request a document from the building manager",
      ],
      channel: "Channel: Telegram · email coming soon",
    },
    problem: {
      label: "The problem",
      lead: "Waiting on a service provider takes time and attention.",
      rest: "Messages go unanswered, follow-ups get forgotten and the task drags on for weeks.",
    },
    how: {
      label: "How it works",
      title: "You approve. It follows through.",
      channels: {
        label: "Channels",
        telegram: "Telegram",
        email: "Email · coming soon",
        other: "Other channels · coming soon",
      },
      steps: [
        { title: "You describe it", text: "In plain language: what you need and from whom." },
        {
          title: "You confirm",
          text: "The request becomes a task with a goal and a completion criterion. It starts only after you approve.",
        },
        {
          title: "It talks and follows up",
          text: "It talks to the other party, reads every reply and sends new messages at the right interval, over days if needed.",
        },
        {
          title: "It finishes or calls you",
          text: "When the goal is met, it stops. On a refusal or anything only you can decide, it lets you know.",
        },
      ],
    },
    principles: {
      label: "Principles",
      title: "Persistent, never pushy.",
      items: [
        {
          title: "Identifies as AI",
          text: "It always says it is an AI agent acting for someone.",
        },
        {
          title: "No means no",
          text: "It does not haggle or pressure. The decision goes back to you.",
        },
        {
          title: "You stay in control",
          text: "Follow every conversation and pause, cancel or take over whenever you want.",
        },
        {
          title: "Privacy",
          text: "It uses only the personal data each task needs, in line with Brazil's LGPD.",
        },
      ],
    },
    byok: {
      label: "BYOK",
      title: "Use your own key.",
      text: "You choose the model and pay the provider directly. No middleman on your AI bill.",
      providersLabel: "Supported providers",
      providers: [
        { name: "Anthropic", models: "Claude" },
        { name: "OpenAI", models: "GPT" },
        { name: "Google", models: "Gemini" },
        { name: "OpenRouter", models: "Many models" },
      ],
    },
    status: {
      label: "Status",
      title: "Get notified when we open.",
      text: "Relent is in development. Join the waitlist and get your invite first.",
    },
  },
};
