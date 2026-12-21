import type { Dictionary } from "./pt";

export const en: Dictionary = {
  meta: {
    title: "Klock Tecnologia | Old code, new pair of hands.",
    description:
      "Senior partner behind agencies: production systems, integrations, security, cover for your only developer, and systems ready for agents.",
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
    home: "Klock Tecnologia — home",
  },
  hero: {
    strip: ["Klock Tecnologia", "Est. 2020", "Cuiabá, BR", "Brazil · USA"],
    title: "Old code, new pair of hands.",
    subtitle:
      "Your name out front. Us in the back room. We look after the system that is already live — fixes, integrations, security and steady improvement — without stopping the operation or showing up in front of your client.",
    primary: "Talk to us",
    primarySubject: "Production system — intro",
    secondary: "See how we help",
    spec: {
      title: "The short version",
      file: "klock.spec",
      rows: [
        { key: "For", value: "Agencies and software houses · Brazil and USA" },
        { key: "Behind the scenes", value: "Your name out front. Not ours." },
        { key: "Old systems", value: "PHP · Laravel · CodeIgniter · Node · React/Next" },
        { key: "Security", value: "Facts checked. Fixes tested." },
        { key: "Only developer", value: "They rest. The system doesn't." },
        { key: "Contract", value: "Not full-time. Not gone either." },
        { key: "AI", value: "AI helps. Humans decide." },
      ],
      now: "Now",
      clocks: { saoPaulo: "SAO", newYork: "NYC", portland: "PDX", lisbon: "LIS" },
    },
  },
  moat: {
    label: "Why Klock",
    title: "Not just another developer.",
    intro:
      "Good developers are not rare. Rare is someone who walks into an old system, gets it quickly, watches the security side, never exposes your client and is still there when the month gets busy. That is the job.",
    items: [
      {
        title: "Your name out front",
        text: "We work behind your agency or software house. To the end client, you delivered it. Discretion is not a favour here. It is part of the service.",
        tagsLabel: "In practice",
        tags: ["Behind the scenes", "No exposure", "Brazil and USA"],
      },
      {
        title: "Old system, no drama",
        text: "We start from the code that exists, learn what it does and improve it in small steps. No proposal to rewrite everything just because it would look nicer.",
        tagsLabel: "In practice",
        tags: ["PHP", "Laravel", "Node", "React/Next"],
      },
      {
        title: "Security before the scare",
        text: "We follow critical PHP and Node fixes, check the facts, patch and test. When an old version no longer gets an official fix, we treat the risk case by case instead of pretending it went away.",
        tagsLabel: "In practice",
        tags: ["PHP", "Node", "Tested fixes"],
      },
      {
        title: "AI helps. Humans decide.",
        text: "AI helps us read unfamiliar code, hunt for problems and test more. A named senior human still makes the call. Faster, yes. On autopilot, no.",
        tagsLabel: "In practice",
        tags: ["Faster reading", "More tests", "Human call"],
      },
      {
        title: "The contract flexes with the month",
        text: "Start small, scale up when it gets busy, scale down when it calms down. No full-time hire for one hard month — and no disappearing act the month after.",
        tagsLabel: "In practice",
        tags: ["Fractional", "Month to month", "No fine print"],
      },
    ],
  },
  useCases: {
    label: "When people call us",
    title: "Real situations. No waffle.",
    intro: "If one of these sounds familiar, we can probably help.",
    items: [
      {
        title: "“Our only developer is going on holiday.”",
        text: "We cover the absence so they can actually rest. Urgent fixes, client questions, system still live — without turning holiday into disguised on-call.",
        tagsLabel: "Situation",
        tags: ["Holiday", "Leave", "Overload"],
      },
      {
        title: "“A critical flaw just dropped. Now what?”",
        text: "We check whether your system is exposed, patch it, test it and write down what changed. PHP, Node and project libraries all sit in the same routine.",
        tagsLabel: "Situation",
        tags: ["Security", "PHP", "Node"],
      },
      {
        title: "“We inherited a system we don't know.”",
        text: "We read the code, map what matters and start with what hurts. Changing teams should not mean changing one problem for another.",
        tagsLabel: "Situation",
        tags: ["Someone else's code", "Handover", "Maintenance"],
      },
      {
        title: "“It breaks where systems meet.”",
        text: "Another system, an outside service or software installed at the client: we find where the conversation fails and make it hold.",
        tagsLabel: "Situation",
        tags: ["Integrations", "APIs", "Desktop software"],
      },
      {
        title: "“The portal has to stay up.”",
        text: "Institutional portal, with or without a content panel: fixes, security, speed and improvement without taking down what the public already uses.",
        tagsLabel: "Situation",
        tags: ["Portal", "Content", "Security"],
      },
      {
        title: "“This month is heavy. We can't hire.”",
        text: "Senior help sized to the month. When things calm down, the contract shrinks with them. Not full-time. Not gone either.",
        tagsLabel: "Situation",
        tags: ["Fractional", "Extra hands", "Busy month"],
      },
    ],
  },
  services: {
    label: "What we do",
    title: "Look after it. Connect it. Protect it. Improve it.",
    intro:
      "Most old systems share the same four problems: something breaks, something won't talk, something went unsafe and nobody has time. Those are the four fronts we cover.",
    items: [
      {
        title: "Care for what is already live",
        text: "Bug fixes, version and library updates, tests and small improvements. The system keeps working while it gets better.",
        tagsLabel: "Technologies",
        tags: ["Laravel", "PHP / CodeIgniter", "Node / NestJS", "React/Next"],
      },
      {
        title: "Integrations that stop breaking",
        text: "Links between systems, message queues and outside services. Risk usually lives in the conversation between them, so that is where we look first.",
        tagsLabel: "Technologies",
        tags: ["APIs", "GraphQL", "RabbitMQ", "Desktop software"],
      },
      {
        title: "Security as routine",
        text: "Flaws fixed, risk read properly and a clear report of what was found and what was done. Before the incident, not after the bill.",
        tagsLabel: "In practice",
        tags: ["Critical flaws", "Clear report", "Tested fixes"],
      },
      {
        title: "Cover for the only developer",
        text: "Holiday, leave or overload: we step in as cover and hand the house back tidy. We are the backup, not the replacement.",
        tagsLabel: "In practice",
        tags: ["Holiday", "Leave", "Overload"],
      },
      {
        title: "Improvement without a rewrite",
        text: "Better in parts, with tests and a way back. A full rewrite only when it truly makes sense, with the reason explained in plain English.",
        tagsLabel: "In practice",
        tags: ["Small steps", "Tests", "Way back"],
      },
      {
        title: "Shipping without holding your breath",
        text: "Docker and automated publishing, properly kept: the same path from code to live, every time. Less manual ritual, fewer Friday surprises.",
        tagsLabel: "Technologies",
        tags: ["Docker", "CI/CD", "Repeatable releases"],
      },
    ],
  },
  agents: {
    label: "Ready for agents",
    title: "Your system, ready for agents.",
    intro:
      "It does not have to be an old system. Any application in use — current, in production, with people depending on it — can be made ready for agents. And an AI agent does not need the keys to the whole house: a clean API, a CLI where it makes sense, and an MCP server with permissions, limits and a record of everything done.",
    items: [
      {
        title: "Read without digging in the database",
        text: "The agent reads orders, tasks and status through a door built for it. No direct database access, no shared password sitting in a forgotten file.",
        tagsLabel: "In practice",
        tags: ["Clean API", "Read-only", "Right permission"],
      },
      {
        title: "Act with limits and a record",
        text: "Open a ticket, update a task, log time: the agent acts inside what was allowed, and every action is recorded for you to check later.",
        tagsLabel: "In practice",
        tags: ["MCP server", "Clear limits", "Everything recorded"],
      },
      {
        title: "Routine work, human approval",
        text: "The repetitive part, the agent prepares. The part that matters, a person approves first. Good automation knows where to stop.",
        tagsLabel: "In practice",
        tags: ["Routine", "Human approval", "No surprises"],
      },
      {
        title: "Docs an agent can actually use",
        text: "Living documentation in a shape agents can read without guessing: what the system does, where to touch and what to leave alone. Less guessing, more right work.",
        tagsLabel: "In practice",
        tags: ["Living docs", "Clear context", "Less guessing"],
      },
      {
        title: "AI discovers. Code repeats.",
        text: "Not everything needs to run on AI. Sometimes the process that today depends on a provider can move out and become code in your own system: AI helps discover the pattern, and your code repeats it — cheaper, faster, testable and auditable. AI stays where it is good, interpreting and proposing. The rule stays with you.",
        tagsLabel: "In practice",
        tags: ["No provider lock-in", "Deterministic", "Under your control"],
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
        text: "A bridge that lets the agent call session tools with a single script — and get only the result back.",
      },
      {
        name: "living-docs-skill",
        text: "A skill that keeps project documentation alive and readable for agents, instead of going stale.",
      },
    ],
  },
  security: {
    label: "Security",
    title: "Later is not a plan.",
    intro:
      "A critical flaw does not wait for the next sprint. We follow PHP, Node and library advisories, check what is fact and patch with tests before anything ships.",
    items: [
      {
        title: "Check before alarming anyone",
        text: "Not every advisory is an emergency, and not every emergency arrives as an advisory. We read the source, see whether your system is exposed, then touch it.",
        tagsLabel: "In practice",
        tags: ["Official source", "Real exposure", "No alarmism"],
      },
      {
        title: "Patch it, then prove it",
        text: "Fix applied, tests passing, change written down. If an old version has no official fix, we explain the risk and the possible path. No magic promised.",
        tagsLabel: "In practice",
        tags: ["Fix", "Tests", "Written record"],
      },
      {
        title: "Tools help. People answer for it.",
        text: "Open tools and AI help us hunt faster. What reaches production is still decided by a senior human, not an optimistic robot.",
        tagsLabel: "In practice",
        tags: ["Open tools", "AI", "Human call"],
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
    label: "Cases",
    title: "Real work. Names kept.",
    intro:
      "End clients do not appear here because the work happened behind partners. What we can show is the kind of system, the problem and the work done. The rest is discretion — and that, too, is proof.",
    items: [
      {
        title: "Global athletic brand platform",
        text: "Production system served through a US consultancy. Ongoing maintenance, library updates, security fixes and content-block improvements, without taking the platform down.",
        tagsLabel: "Technologies",
        tags: ["Laravel", "Next.js", "Security"],
      },
      {
        title: "US self-storage website and content panel",
        text: "We took over a system with complex rules and several integrations during a team change. Operations held and delivery kept its pace.",
        tagsLabel: "Technologies",
        tags: ["Laravel", "React", "Integrations"],
      },
      {
        title: "Loyalty club for a large Brazilian group",
        text: "A production loyalty platform, improved piece by piece, with separate services talking to each other and a message queue in the middle.",
        tagsLabel: "Technologies",
        tags: ["NestJS", "GraphQL + REST", "React", "RabbitMQ"],
      },
      {
        title: "Old application tied to desktop software",
        text: "An old PHP system leaning hard on its database and on critical integrations. We improved its link to the finance program installed at the client and keep looking after the whole thing.",
        tagsLabel: "Technologies",
        tags: ["PHP", "CodeIgniter", "QuickBooks Desktop"],
      },
      {
        title: "Institutional portals in production",
        text: "Corporate portals looked after, with or without a content panel: security, speed, integrations and steady improvement of what the public sees.",
        tagsLabel: "In practice",
        tags: ["Portal", "Content", "Security"],
      },
    ],
  },
  testimonials: {
    label: "Testimonials",
    title: "The people who hired us recommend us.",
    intro:
      "Excerpts from public LinkedIn recommendations. No names, no companies — just the role of the person who saw the work up close.",
    items: [
      {
        quote:
          "He got up to speed almost immediately. Because he learned our codebase so quickly, we were able to switch engineering teams without losing any development momentum.",
        attribution: "Technical Product Manager · US company",
      },
      {
        quote:
          "He was able to onboard, get the code base into shape, and help our client deliver on a huge backlog of tasks. Great attitude, great work ethic, and very responsive.",
        attribution: "Software Delivery Manager · US software consultancy",
      },
      {
        quote:
          "He shipped stable, well-tested code. A great senior-level engineer with a systems-design mindset, and he cared about making sure our clients were happy.",
        attribution: "Development manager · US software consultancy",
      },
      {
        quote:
          "I was always impressed by his ability to solve complex problems with smart solutions. Deep Laravel knowledge, and not limited to that stack.",
        attribution: "Business unit manager · Brazilian technology company",
      },
    ],
    linkLabel: "See the recommendations on LinkedIn",
  },
  audit: {
    label: "Start small",
    title: "First, an honest read of the system.",
    text: "We look at the code, the integrations and the security risks, then hand back a short report: what worries us, what can wait and where to start. You decide the rest with the paper in hand.",
    cta: "Ask for the system read",
    ctaSubject: "Technical and security read",
  },
  process: {
    label: "How we work",
    title: "Direct talk. Written deal. Delivered in parts.",
    stepPrefix: "STEP",
    steps: [
      {
        title: "You talk to who does it",
        text: "No account layer in between. Whoever hears the problem is who opens the code.",
      },
      {
        title: "Agreed in writing",
        text: "Scope, size of the month and price settled up front. If the month changes, the contract changes with it — also in writing.",
      },
      {
        title: "Work you can check",
        text: "Small parts, tests and a written record of what changed. No black box at month end.",
      },
    ],
  },
  clients: {
    label: "Clients",
    strip: "Partners and clients served in Brazil and the USA",
    regions: "BR · US",
  },
  about: {
    label: "About",
    title: "Small by choice. Senior by necessity.",
    text: "Klock started in 2020 in Cuiabá, Brazil. We work behind agencies and software houses in Brazil and the United States, looking after their clients' systems. Few people, heavy responsibility and no ambition to become a developer factory.",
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
    title: "Tell us where it hurts.",
    text: "We reply within one business day, in English or Portuguese.",
    clocks: { saoPaulo: "SÃO PAULO", newYork: "NEW YORK", portland: "PORTLAND", lisbon: "LISBON" },
  },
  skipLink: "Skip to content",
  footer: {
    label: "Footer",
    tagline: "Old code, new pair of hands. Partner behind agencies and software houses in Brazil and the USA.",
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
