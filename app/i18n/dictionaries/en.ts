import type { Dictionary } from "./pt";

export const en: Dictionary = {
  meta: {
    title: "Klock Tecnologia | Keeping what works running is engineering too.",
    description:
      "Senior partner for agencies in Brazil, the US and Europe: production systems, integrations, security and agents under control, as the contract sets out.",
  },
  nav: {
    label: "Main navigation",
    menu: "Menu",
    services: "What we do",
    security: "Security",
    products: "Products",
    openSource: "Open source",
    relent: "Relent",
    about: "About",
    contact: "Contact",
    cta: "Talk to us",
    language: "Language",
    home: "Klock Tecnologia: home",
  },
  hero: {
    strip: ["Klock Tecnologia", "Est. 2020", "Cuiabá, BR", "Brazil · USA · Europe"],
    title: "Keeping what works running is engineering too.",
    subtitle:
      "Maintenance, gradual modernization and security for agencies and software houses in Brazil, the United States and Europe. Backup when your only developer is away, senior help sized to the month, and the system keeps running. We work with you or your client, on the terms agreed in the contract.",
    map: {
      label:
        "Klock presence: based in Cuiabá, Brazil, serving the United States, Portugal, the United Kingdom and the Netherlands.",
      base: "Cuiabá, Brazil",
      baseNote: "Klock base since 2020",
      unitedStates: "United States",
      portugal: "Portugal",
      unitedKingdom: "United Kingdom",
      netherlands: "Netherlands",
    },
    primary: "Talk to Klock",
    primarySubject: "Production system: intro",
    secondary: "See how we help",
    now: "Now",
    clocks: { saoPaulo: "SAO", newYork: "NYC", portland: "PDX", lisbon: "LIS" },
  },
  moat: {
    visual: {
      label:
        "Curve of the fractional contract across the months: starts small, scales up when busy, scales down when calm.",
      title: "The contract flexes with the month.",
      support: "Not full-time. Not gone either.",
      start: "starts small",
      busy: "busy, scale up",
      calm: "calms down, scale down",
      months: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"],
    },
    label: "Why Klock",
    title: "Not just another developer.",
    intro:
      "Klock exists to solve client problems with technology, including the one nobody wants to touch: the system that is already running, paying the bills and unable to stop. Good developers are not rare. Rare is someone who walks into that system, gets it quickly, watches the security side and is still there when the month gets busy. That is the job.",
    paragraphs: [
      {
        lead: "You or your client.",
        text: "We work with agencies and software houses in Brazil, the United States and Europe, starting with Portugal, the United Kingdom and the Netherlands. We can deal with you directly or talk to your client, whichever way the contract sets out. No surprises on either side.",
      },
      {
        lead: "Live systems, handled calmly.",
        text: "We start from the code that exists, be it PHP, Laravel, CodeIgniter, Node or React/Next. We learn what it does and change it a little at a time, tested, with an easy rollback. No proposal to rewrite everything just because it would look nicer. Security comes before the scare, too: we follow critical PHP and Node fixes, check the facts, patch and prove it. When an old version no longer gets an official fix, we treat the risk case by case instead of pretending it went away.",
      },
      {
        lead: "AI helps. Humans decide.",
        text: "AI helps us read unfamiliar code, hunt for problems, test more than hands alone would manage, and measure what matters: performance, data structures, response times and infrastructure cost. That makes maintenance faster and more consistent, chasing the right practice for that system rather than this week's fashion. The call, though, stays with a named senior human who answers for what reaches production. Faster, yes. On autopilot, no.",
      },
      {
        lead: "The contract flexes with the month.",
        text: "Start small, scale up when it gets busy, scale down when it calms down. No full-time hire to survive one hard month, and no disappearing act the month after. Not full-time. Not gone either.",
      },
    ],
  },
  useCases: {
    visual: {
      label:
        "Cover for the lone developer: on holiday their line turns dashed, Klock covers firmly in green, and on their return everything goes back to normal.",
      dev: "lone developer",
      resting: "rests",
      klock: "Klock",
      covering: "covers",
      holiday: "holiday",
      back: "back",
      closing: "They rest. The system doesn't.",
    },
    label: "When people call us",
    title: "Real situations. No waffle.",
    intro: "If one of these sounds familiar, we can probably help.",
    paragraphs: [
      {
        lead: "“Our only developer is going on holiday.”",
        text: "We cover the absence so they can actually rest: urgent fixes, client questions and the system still live, without turning holiday into disguised on-call. Leave and overload get the same cover. And when the problem is just a heavy month with no room to hire, senior help arrives sized to that month, and the contract shrinks when things calm down.",
      },
      {
        lead: "“A critical flaw just dropped. Now what?”",
        text: "We check whether your system is really exposed, patch it, test it and write down what changed. PHP, Node and the project libraries in the same routine, no alarmism and no leaving it for later. The same care applies when you inherit a system you do not know: we read the code, map what matters and start with what hurts. Changing teams should not mean changing one problem for another.",
      },
      {
        lead: "“It breaks where systems meet.”",
        text: "It usually does. Another system, an outside service or desktop software on the client's machines: we find where the connection fails and make it reliable. The same goes for the institutional portal that has to stay up, with or without a CMS: fixes, security and speed without taking down what the public already uses.",
      },
    ],
  },
  services: {
    visual: {
      label:
        "The four verbs of the work: look after what is already running, connect it without taking the rest down, protect it before it hurts, and keep it moving without downtime.",
      verbs: [
        { word: "look after it", support: "what is already running" },
        { word: "connect it", support: "without taking the rest down" },
        { word: "protect it", support: "before it hurts" },
        { word: "keep it moving", support: "without downtime" },
      ],
    },
    label: "What we do",
    title: "Look after it. Connect it. Protect it. Keep it moving.",
    intro:
      "Most live systems run into the same trouble: something breaks, something won't talk to the rest, something's exposed, and nobody has time. That's the work we take on.",
    paragraphs: [
      {
        lead: "Look after what is already running.",
        text: "Bug fixes, version and library updates, tests and small improvements across Laravel, PHP and CodeIgniter, Node and NestJS, React and Next. Rust earns its place where a service needs speed and a smaller bill, without rewriting the whole system. Laravel in Rust stays on our bench for now, tested carefully before anyone trusts it with production. The system keeps working while it gets better, and it improves in parts: a full rewrite only when it truly makes sense, with the reason explained in plain English. Shipping is part of the care, too: Docker, AWS and Terraform where the infrastructure calls for it, Laravel Cloud or Hostinger where the system already lives. The path from code to live stays written down and repeatable, every time. Less manual ritual, fewer Friday surprises.",
      },
      {
        lead: "Connect it without taking the rest down.",
        text: "Integrations between systems, APIs, GraphQL, message queues such as RabbitMQ and desktop software installed at the client. Risk usually lives in the conversation between the parts, not inside each one. That is where we look first, and where we leave a record, a limit and a way back.",
      },
      {
        lead: "Protect it before it hurts.",
        text: "We fix the flaws, tell you plainly how bad the risk is, and report clearly what we found and what we did. Before it costs you, not after. Security here is not a project with an end date. It is routine, for as long as the system is live.",
      },
      {
        lead: "Cover the person who cannot stop.",
        text: "Holiday, leave or overload for the only developer: we step in, look after the house and hand it back tidy, with everything written down. We are the backup, not the replacement. They rest. The system doesn't.",
      },
    ],
  },
  agents: {
    visual: {
      label:
        "Arched doors for the agent, CLI, MCP and API, standing on the line of the system already running, with clear limits and a full audit trail.",
      doors: ["CLI", "MCP", "API"],
      base: "the system already running",
      closing: "clear limits, and a full audit trail",
      note: "Whatever door comes next follows the same rule.",
    },
    label: "Agents, under control",
    title: "Agents use the door. Not the window.",
    intro:
      "It doesn't have to be old. If people rely on it today, it can be opened up to agents. And an agent doesn't need the keys to the kingdom: a tidy API, a CLI where it helps, and an MCP server with clear limits and a full audit trail.",
    paragraphs: [
      {
        lead: "No master key.",
        text: "The agent reads orders, tasks and status through a door built for it, without digging in the database or using a shared password from a forgotten file. When it needs to act, such as opening a ticket, updating a task or logging time, it acts inside the agreed limit, and every action is recorded for you to check later. The repetitive part it prepares; the part that matters, a person approves first. The documentation keeps up, too: alive, in a shape agents can read without guessing, saying what the system does, where to touch and what to leave alone.",
      },
      {
        lead: "AI discovers. Code repeats.",
        text: "Not everything needs to run on AI. Sometimes the process that today depends on a provider, and locks you to it, can move out and become code in your own system. AI helps discover the pattern; your code repeats it, deterministically: cheaper, faster, testable and auditable. AI stays where it is good, interpreting and proposing. The rule stays under your control.",
      },
    ],
    proofLabel: "Public proof",
    proofText: "Not theory: open tools, published and used in our own day-to-day work.",
    repos: [
      {
        name: "active-collab-cli",
        text: "CLI, terminal UI and MCP server for ActiveCollab: tasks and time entries open to coding agents.",
      },
      {
        name: "jira-cli",
        text: "CLI, terminal UI and MCP server for Jira Cloud, from the terminal or from the agent.",
      },
      {
        name: "claude-code-mode",
        text: "A bridge that lets the agent call session tools with a single script and get only the result back.",
      },
      {
        name: "living-docs-skill",
        text: "A skill that keeps project documentation alive and readable for agents, instead of going stale.",
      },
    ],
  },
  security: {
    visual: {
      label:
        "Pulse line of the security routine: patch spikes in PHP and Node, month after month, always check, patch and prove.",
      title: "PHP and Node, month after month",
      closing: "check, patch, prove",
    },
    label: "Security",
    title: "Later is not a plan.",
    intro:
      "A critical flaw does not wait for the next sprint. We follow PHP, Node and library advisories, verify what's real, patch it, test it, then ship.",
    paragraphs: [
      {
        lead: "Check before alarming anyone.",
        text: "Not every advisory is an emergency, and not every emergency arrives as an advisory. We read the official source, see whether your system is actually exposed, and only then touch it. Verify first. Raise the alarm only when it's warranted.",
      },
      {
        lead: "Patch it, then prove it.",
        text: "Fix applied, tests passing, change written down. If an old version has no official fix, we explain the risk and the possible path, with no magic promised. Later is not a plan, but hurry without proof is not one either.",
      },
      {
        lead: "Tools help. People answer for it.",
        text: "Open tools and AI help us hunt faster and test more. What reaches production is still decided by a senior human, not an optimistic robot.",
      },
    ],
    tools: {
      label: "Tools we publish",
      text: "Part of what we use is open for anyone to read:",
      repos: [
        {
          name: "deep-health",
          text: "Finds known flaws in project libraries and helps update them with tests.",
        },
        {
          name: "claude-secret-mask",
          text: "Hides passwords and keys before any text reaches an AI model.",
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
    flow: "You describe what you need in plain language and confirm before anything starts. Relent talks to the other party, reads every reply and follows up at the right interval, for days if needed. When it is resolved, it stops and tells you. When a refusal shows up, or a decision only you can make, it calls you in. Persistent, never pushy.",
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
      },
      "claude-code-mode": {
        description:
          "Code mode for Claude Code: the model writes a single script that calls the session's tools, and only the result comes back.",
      },
      "claude-mermaid-render": {
        description:
          "Plugin that renders Mermaid diagrams in the transcript: colored Unicode cards in the terminal, native SVG on desktop.",
      },
      "claude-usage-mod": {
        description: "Status bar above the prompt: cache, tokens, cost and 5h/7d limits with countdown and forecast.",
      },
      "claude-cache-statusline": {
        description: "Rust status line: accumulated tokens, cache, cost, active MCPs and tokens per second.",
      },
      "pi-claude-hooks": {
        description: "Runs hooks written in Claude Code's settings.json format inside the Pi agent, with matching behavior.",
      },
      "jira-cli": {
        description: "CLI to browse and read Jira Cloud from the terminal, in a single Rust binary.",
      },
      "active-collab-cli": {
        description: "Cross-platform CLI for self-hosted ActiveCollab (REST API v1): query tasks from the terminal.",
      },
      "docker-php-env-generate": {
        description: "Generates ready-to-use Docker Compose environments for PHP applications in minutes.",
      },
    },
  },
  experience: {
    visual: {
      label:
        "Case sectors in large type: a global sports brand, a self-storage company, a loyalty program, a desktop integration and institutional portals. Client names, never.",
      note: "The sector in large type. Client names, never.",
      sectors: [
        { name: "global sports brand", support: "through a US consultancy" },
        { name: "self-storage company", support: "in the United States" },
        { name: "loyalty program", support: "Brazil" },
        { name: "desktop integration", support: "Brazil" },
        { name: "institutional portals", support: "Brazil" },
      ],
    },
    label: "Cases",
    title: "Real work.",
    intro:
      "Recent work, told by the kind of system and the problem we solved. That tells you most of what you need.",
    paragraphs: [
      {
        lead: "A global sports brand and US self-storage.",
        text: "For a global sports brand platform, working through a US consultancy, we maintain a live Laravel and Next.js system: libraries updated, security flaws fixed and content shipping without downtime. For a US self-storage company, we took over the Laravel and React site and admin in the middle of a team change, complex rules and several integrations included. Nothing stopped, and delivery kept moving.",
      },
      {
        lead: "A loyalty program and a desktop integration.",
        text: "For a loyalty program run by a large Brazilian group, we keep improving a live platform of NestJS services talking over GraphQL, REST and a RabbitMQ queue, with React out front. Elsewhere, a live PHP system built on CodeIgniter, with the database at the center of everything and critical integrations to match; we improved its link to the QuickBooks Desktop installed at the client and keep looking after the whole thing.",
      },
      {
        lead: "Portals that have to stay up.",
        text: "We also look after live institutional portals, with or without a CMS. Security, speed, integrations and steady improvement of what the public sees, month after month, without turning every adjustment into an event.",
      },
    ],
  },
  testimonials: {
    label: "Testimonials",
    title: "The people who hired us recommend us.",
    intro:
      "Excerpts from public LinkedIn recommendations, from people who saw the work up close.",
    items: [
      {
        quote:
          "He got up to speed almost immediately. Because he learned our codebase so quickly, we were able to switch engineering teams without losing any development momentum.",
        attribution: "Technical Product Manager · US company",
      },
      {
        quote:
          "I was always impressed by his ability to solve complex problems with smart solutions. Deep Laravel knowledge, and not limited to that stack.",
        attribution: "Business unit manager · Brazilian technology company",
      },
      {
        quote:
          "He was able to onboard, get the code base into shape, and help our client deliver on a huge backlog of tasks. Great attitude, great work ethic, and very responsive.",
        attribution: "Software Delivery Manager · US software consultancy",
      },
      {
        quote:
          "He is the guy when it comes to backend development, like Laravel and NodeJS. I recommend him to anyone looking for someone who raises the level of the game and gets things done.",
        attribution: "Tech Lead · Brazilian technology company",
      },
      {
        quote:
          "He shipped stable, well-tested code. A great senior-level engineer with a systems-design mindset, and he cared about making sure our clients were happy.",
        attribution: "Development manager · US software consultancy",
      },
      {
        quote:
          "He quickly stood out for his competence and agility. A talented developer whose contribution to any project or team would be very valuable.",
        attribution: "Product Manager · large Brazilian industrial group",
      },
      {
        quote:
          "He was always a technical reference on the team, with sharp logical reasoning and the ability to solve complex problems.",
        attribution: "Tech Lead · Brazilian technology company",
      },
    ],
    linkLabel: "See the recommendations on LinkedIn",
  },
  audit: {
    label: "Start small",
    title: "Start with a straight read on your system.",
    text: "We look at the code, the integrations and where security is exposed, then hand back a short report: what worries us, what can wait and where to start. Then you decide, report in hand.",
    cta: "Request a system review",
    ctaSubject: "System review request",
  },
  process: {
    label: "How we work",
    title: "Direct talk. Written deal. Delivered in parts.",
    paragraphs: [
      {
        lead: "You talk to the person doing the work.",
        text: "No account managers in the middle. The person who hears the problem opens the code. The deal goes in writing before anything starts: scope, hours and price. If the month changes, the contract changes with it, also in writing, no fine print.",
      },
      {
        lead: "Work you can check.",
        text: "We deliver in small parts, with tests and a written record of what changed in each one. You know what went in, why it went in and how to go back if you need to. No black box when the invoice arrives.",
      },
    ],
  },
  clients: {
    label: "Clients",
    strip: "Agencies and software houses served in Brazil, the USA and Europe",
    regions: "BR · US · PT · UK · NL",
  },
  about: {
    label: "About",
    title: "Small by choice. Senior by necessity.",
    paragraphs: [
      "Klock started in 2020 in Cuiabá, Brazil, and stays small by choice. We work for agencies and software houses in Brazil, the United States and Europe, starting with Portugal, the United Kingdom and the Netherlands, looking after their systems and their clients' systems, as the contract sets out. We maintain, improve, fix and update, keep the house in order, and we are not afraid to touch code someone else wrote. That covers the production system that cannot stop and the current one that still needs to move.",
      "More than ten years of experience with web platforms and distributed systems, few people and heavy responsibility. No ambition to become a developer factory. Senior by necessity, straight in how we deal.",
    ],
  },
  founder: {
    eyebrow: "Founder",
    name: "Evaldo Klock",
    role: "Senior software engineer",
    bio: "10+ years building web platforms and distributed systems across Laravel, Node.js and Rust, with infrastructure on AWS and Terraform. Works with clients in Brazil, the United States and Europe and leads the development of Relent.",
    links: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
    },
  },
  contact: {
    label: "Contact",
    title: "Tell us where it hurts.",
    text: "We reply within one business day, in English or Portuguese.",
    signature: "We enjoy a good problem.",
    clocks: { saoPaulo: "SÃO PAULO", newYork: "NEW YORK", portland: "PORTLAND", lisbon: "LISBON" },
  },
  skipLink: "Skip to content",
  footer: {
    label: "Footer",
    tagline: "Keeping what works running is engineering too. Partner to agencies and software houses in Brazil, the USA and Europe.",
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
      text: "Reschedule an appointment. Chase a quote from the repair shop. Request a document from the building manager. Small, annoying, easy to forget. That is exactly the kind of pending task Relent follows through to the end.",
      channel: "On Telegram today. Email soon.",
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
      paragraphs: [
        {
          lead: "You describe it and confirm.",
          text: "In plain language: what you need and from whom. The request becomes a task with a goal and a completion criterion, and it starts only after you approve. Nothing goes out in your name without your OK.",
        },
        {
          lead: "It talks, follows up and finishes.",
          text: "Relent talks to the other party, reads every reply and tries again at the right interval, over days if needed. When the goal is met, it stops. On a refusal, or anything only you can decide, it lets you know and waits.",
        },
      ],
    },
    principles: {
      label: "Principles",
      title: "Persistent, never pushy.",
      paragraphs: [
        {
          lead: "It identifies as AI.",
          text: "Always. Relent says it is an agent acting for someone, and no means no: it does not haggle or pressure, it hands the decision back to you.",
        },
        {
          lead: "You stay in control.",
          text: "Follow every conversation and pause, cancel or take over whenever you want. It uses only the personal data each task needs, in line with Brazil's LGPD.",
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
