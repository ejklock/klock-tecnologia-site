export const pt = {
  meta: {
    title: "Klock Tecnologia | Manutenção e modernização de sistemas legados Laravel, PHP e React/Next",
    description:
      "Manutenção, modernização, integrações e segurança proativa de sistemas legados Laravel, PHP e React/Next. Parceiro de agências no Brasil e nos EUA.",
  },
  nav: {
    label: "Navegação principal",
    menu: "Menu",
    services: "Serviços",
    security: "Segurança",
    products: "Produtos",
    openSource: "Open source",
    relent: "Relent",
    about: "Sobre",
    contact: "Contato",
    cta: "Falar com a gente",
    language: "Idioma",
    home: "Klock Tecnologia — início",
  },
  hero: {
    strip: ["Klock Tecnologia", "Est. 2020", "Cuiabá, BR", "Brasil · EUA"],
    title: "Seu sistema legado em produção, mantido e modernizado sem travar a operação.",
    subtitle:
      "Somos o parceiro de agências, software houses e empresas que precisam de um dev sênior para cuidar de sistemas Laravel, PHP e React/Next com integrações complexas — com discrição total. Seu cliente nunca sabe que existimos. E é assim que deve ser.",
    primary: "Falar com a gente",
    primarySubject: "Sistema legado — conversa",
    secondary: "Ver serviços",
    spec: {
      title: "Ficha técnica",
      file: "klock.spec",
      rows: [
        { key: "Stack", value: "Laravel · PHP · React/Next · Node/NestJS · AWS" },
        { key: "Especialidade", value: "Legado · Integrações de APIs · Segurança proativa" },
        { key: "Infra", value: "Docker · Pipelines CI/CD · Deploy repetível" },
        { key: "Experiência", value: "10+ anos com PHP/Laravel e TypeScript/JavaScript" },
        { key: "Prova", value: "13+ recomendações públicas no LinkedIn" },
        { key: "Atuação", value: "Parceiro de agências · Brasil e EUA · UTC−3" },
        { key: "Resposta", value: "Até 1 dia útil" },
      ],
      now: "Agora",
      clocks: { saoPaulo: "SAO", newYork: "NYC", portland: "PDX", lisbon: "LIS" },
    },
  },
  services: {
    label: "Serviços",
    title: "Legado, integrações e segurança — sem travar a operação.",
    intro:
      "Sistemas em produção para marcas globais e grandes empresas no Brasil e nos EUA, sempre via parceiros e sempre com discrição. Produto próprio (Relent) e ferramentas open source completam a prova.",
    items: [
      {
        title: "Manutenção e sustentação de legado",
        text: "Correções, upgrades de versão e dependências, testes e evolução contínua de sistemas que não podem parar.",
        tagsLabel: "Áreas",
        tags: ["Laravel", "PHP / CodeIgniter", "React/Next", "Suporte contínuo"],
      },
      {
        title: "Integrações entre APIs",
        text: "Lógica complexa entre sistemas, filas e mensageria, GraphQL e REST — sem quebrar o que já funciona.",
        tagsLabel: "Tecnologias",
        tags: ["APIs REST", "GraphQL", "RabbitMQ", "NestJS"],
      },
      {
        title: "Segurança proativa",
        text: "Correção de falhas, relatórios de segurança e validação de vulnerabilidades com ferramentas determinísticas + IA, antes do incidente.",
        tagsLabel: "Áreas",
        tags: ["Vulnerabilidades", "Patches", "Relatórios", "Hardening"],
      },
      {
        title: "Portais institucionais",
        text: "Manutenção e evolução de portais corporativos, com ou sem CMS: conteúdo, performance, segurança e integrações.",
        tagsLabel: "Foco",
        tags: ["CMS", "Performance", "SEO técnico"],
      },
      {
        title: "Modernização gradual",
        text: "Sair do legado sem reescrever tudo do zero e sem parar a operação: etapas pequenas, reversíveis e testadas.",
        tagsLabel: "Áreas",
        tags: ["Upgrades", "Refatoração", "Testes"],
      },
      {
        title: "Docker e pipelines CI/CD",
        text: "Criação e manutenção de ambientes Docker e pipelines de build, testes e deploy repetível — o caminho do commit à produção, previsível em todos os projetos.",
        tagsLabel: "Áreas",
        tags: ["Docker", "CI/CD", "Deploy", "Automação"],
      },
    ],
  },
  security: {
    label: "Segurança",
    title: "Segurança como parte da engenharia, não um extra.",
    intro:
      "Revisão de segurança de código, identificação e correção de vulnerabilidades e validação de patches — nos produtos que construímos e nos sistemas de clientes que mantemos sob contrato.",
    items: [
      {
        title: "Desenvolvimento seguro",
        text: "Padrões seguros desde o primeiro commit: revisão de código, gestão de dependências e checagem contínua de vulnerabilidades conhecidas no pipeline.",
        tagsLabel: "Práticas",
        tags: ["Code review", "Dependências", "CI"],
      },
      {
        title: "Identificação e correção de vulnerabilidades",
        text: "Varredura de dependências e de código, triagem por severidade e correção com validação do patch e testes antes de subir.",
        tagsLabel: "Áreas",
        tags: ["OSV / CVE", "Triagem", "Patch validation"],
      },
      {
        title: "Hardening e resposta",
        text: "Endurecimento de configuração, gestão de segredos e resposta a alertas de segurança, com ponto de contato dedicado.",
        tagsLabel: "Áreas",
        tags: ["Hardening", "Segredos", "LGPD"],
      },
    ],
    tools: {
      label: "Ferramentas abertas de segurança",
      text: "Publicamos o que usamos no dia a dia:",
      repos: [
        {
          name: "deep-health",
          text: "Varredura OSV/CVE com atualização segura de dependências e validação por testes.",
        },
        {
          name: "claude-secret-mask",
          text: "Mascaramento de segredos antes de chegarem ao modelo.",
        },
      ],
    },
  },
  products: {
    label: "Produtos",
    title: "Produtos que construímos e mantemos.",
    intro: "Além dos projetos para clientes, desenvolvemos produtos próprios — o mesmo rigor, aplicado aos nossos problemas.",
    status: "Em desenvolvimento",
    tagline: "Um agente de IA que acompanha pendências por você.",
    text: "Remarcar uma consulta, cobrar um orçamento, pedir um documento. O Relent conversa com a outra parte, insiste com educação ao longo dos dias e te chama quando resolve — ou quando precisa de uma decisão sua.",
    cta: "Conhecer o Relent",
    steps: [
      { title: "Você descreve", text: "O que precisa e com quem, em linguagem natural." },
      { title: "Você confirma", text: "Vira uma tarefa com objetivo claro. Só começa com o seu ok." },
      { title: "Ele conversa e insiste", text: "Lê cada resposta e retoma no intervalo certo." },
      { title: "Ele conclui ou te chama", text: "Para quando resolve. Te avisa se precisar de você." },
    ],
  },
  openSource: {
    label: "Open source",
    title: "Ferramentas abertas para engenharia com IA.",
    intro: "Plugins, skills e CLIs que usamos no dia a dia com Claude Code, Pi e agentes de código — publicados no GitHub.",
    profile: "github.com/ejklock",
    repos: {
      "living-docs-skill": {
        description:
          "Skill para agentes de IA que mantém a documentação do projeto viva: constituição, ADRs, PRDs e diagramas Mermaid, sem drift.",
        tags: ["Agent skill", "Claude Code", "Cursor"],
      },
      "claude-code-mode": {
        description:
          "Code mode para o Claude Code: o modelo escreve um único script que chama as ferramentas da sessão — só o resultado volta.",
        tags: ["Claude Code", "Tokens"],
      },
      "claude-mermaid-render": {
        description:
          "Plugin que renderiza diagramas Mermaid no transcript: cards Unicode coloridos no terminal, SVG nativo no desktop.",
        tags: ["Claude Code", "Mermaid"],
      },
      "claude-usage-mod": {
        description: "Barra acima do prompt com cache, tokens, custo e limites de 5h/7d com contagem regressiva e previsão.",
        tags: ["Claude Code", "Observabilidade"],
      },
      "claude-cache-statusline": {
        description: "Statusline em Rust: tokens acumulados, cache, custo, MCPs ativos e tokens por segundo.",
        tags: ["Rust", "Claude Code"],
      },
      "pi-claude-hooks": {
        description: "Hooks no formato settings.json do Claude Code rodando no agente Pi, com paridade de comportamento.",
        tags: ["Pi", "Hooks"],
      },
      "jira-cli": {
        description: "CLI para navegar e ler o Jira Cloud direto do terminal, em um único binário Rust.",
        tags: ["Rust", "CLI"],
      },
      "active-collab-cli": {
        description: "CLI multiplataforma para ActiveCollab self-hosted (REST API v1): consulte tarefas direto do terminal.",
        tags: ["CLI", "ActiveCollab"],
      },
      "docker-php-env-generate": {
        description: "Gera ambientes Docker Compose prontos para aplicações PHP em minutos.",
        tags: ["PHP", "Docker"],
      },
    },
  },
  experience: {
    label: "Experiência",
    title: "Experiência recente, anonimizada por discrição.",
    intro:
      "Clientes finais não são nomeados — discrição é parte do serviço. O que dá para mostrar é o tipo de sistema, a stack e o trabalho feito, incluindo Docker e pipelines CI/CD aprimorados em cada um deles.",
    items: [
      {
        title: "Marca esportiva global",
        text: "Plataforma em produção com manutenção evolutiva, segurança e blocos de conteúdo.",
        tagsLabel: "Stack",
        tags: ["Laravel", "Next.js"],
      },
      {
        title: "Empresa americana de self-storage",
        text: "Takeover de site e CMS com integrações complexas, sem perder momentum na troca de time.",
        tagsLabel: "Stack",
        tags: ["Laravel", "React", "Integrações de APIs"],
      },
      {
        title: "Clube de fidelidade de grande grupo brasileiro",
        text: "Microsserviços e evolução de plataforma de fidelidade em produção.",
        tagsLabel: "Stack",
        tags: ["NestJS", "GraphQL + REST", "React", "RabbitMQ"],
      },
      {
        title: "Aplicação legada database-driven",
        text: "Sistema legado com integrações críticas e modernização da integração com QuickBooks Desktop.",
        tagsLabel: "Stack",
        tags: ["PHP", "CodeIgniter", "Integrações"],
      },
    ],
  },
  testimonials: {
    label: "Recomendações",
    title: "Quem trabalhou com a gente, recomenda.",
    intro:
      "Trechos de recomendações públicas no LinkedIn, atribuídos só por cargo e tipo de empresa — sem nomear pessoas nem empresas.",
    items: [
      {
        quote:
          "Sempre me impressionei com a capacidade dele em resolver problemas complexos com soluções inteligentes. Ele tem um conhecimento único em Laravel.",
        attribution: "Gerente de unidade de negócios, empresa de tecnologia no Brasil",
      },
      {
        quote:
          "Ele é o cara quando se trata de desenvolvimento backend, como Laravel e NodeJS. Recomendo para quem busca alguém que eleva o nível do jogo.",
        attribution: "Tech Lead, empresa de tecnologia no Brasil",
      },
      {
        quote:
          "Evaldo rapidamente se destacou por sua competência e agilidade. Sua contribuição para qualquer projeto ou equipe seria muito valiosa.",
        attribution: "Product Manager, grande grupo industrial brasileiro",
      },
    ],
    linkLabel: "Ver todas as recomendações no LinkedIn",
  },
  audit: {
    label: "Porta de entrada",
    title: "Auditoria técnica e de segurança do seu legado.",
    text: "Relatório enxuto com riscos priorizados, quick wins e plano de evolução. Preço fechado, prazo curto — e você decide os próximos passos com o relatório na mão.",
    cta: "Pedir uma auditoria",
    ctaSubject: "Auditoria técnica e de segurança",
  },
  process: {
    label: "Como trabalhamos",
    title: "Conversa direta, proposta por escrito, entrega em etapas.",
    stepPrefix: "ETAPA",
    steps: [
      {
        title: "Conversa direta",
        text: "Você fala com quem escreve o código. Sem gerente de conta no meio.",
      },
      {
        title: "Proposta por escrito",
        text: "Escopo e preço combinados antes de começar. Sem surpresa.",
      },
      {
        title: "Entrega em etapas",
        text: "Entregas parciais com relatório do que foi feito em cada uma.",
      },
    ],
  },
  clients: {
    label: "Clientes",
    strip: "Clientes atendidos direto ou com times alocados",
    regions: "BR · US",
  },
  about: {
    label: "Sobre",
    title: "Uma consultoria pequena por escolha.",
    text: "A Klock foi fundada em 2020, em Cuiabá, MT. Atuamos como dev sênior parceiro de agências e software houses no Brasil e nos Estados Unidos, mantendo e modernizando os sistemas dos clientes delas — com código claro, prazos combinados e discrição total.",
    facts: [
      { key: "Experiência", value: "10+ anos" },
      { key: "Fundação", value: "2020" },
      { key: "Sede", value: "Cuiabá, MT" },
      { key: "Atuação", value: "BR · EUA" },
    ],
  },
  founder: {
    eyebrow: "Fundador",
    name: "Evaldo Klock",
    alt: "Evaldo Klock, fundador da Klock Tecnologia",
    role: "Engenheiro de software sênior",
    bio: "Mais de 10 anos em plataformas web e sistemas distribuídos com Node.js, NestJS, TypeScript, PHP/Laravel e AWS. Atende clientes no Brasil e nos Estados Unidos e lidera o desenvolvimento do Relent.",
    links: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "E-mail",
    },
  },
  contact: {
    label: "Contato",
    title: "Conte o que está travando seu sistema.",
    text: "Respondemos em até 1 dia útil, em português ou inglês.",
    clocks: { saoPaulo: "SÃO PAULO", newYork: "NOVA YORK", portland: "PORTLAND", lisbon: "LISBOA" },
  },
  skipLink: "Pular para o conteúdo",
  footer: {
    label: "Rodapé",
    tagline: "Manutenção, modernização e segurança proativa de sistemas legados para agências e empresas no Brasil e nos EUA.",
    navigation: "Navegação",
    social: "Redes",
    rights: "Todos os direitos reservados.",
  },
  notFound: {
    code: "Erro 404",
    title: "Página não encontrada.",
    text: "O endereço pode ter mudado ou não existe mais.",
    back: "Voltar ao início",
    relent: "Conhecer o Relent",
  },
  relent: {
    meta: {
      title: "Relent | Agente de IA que acompanha pendências",
      description:
        "O Relent é um agente de IA que conversa com prestadores de serviço por você até a pendência ser resolvida.",
    },
    breadcrumb: "Trilha de navegação",
    title: "Um agente de IA que acompanha pendências por você.",
    subtitle:
      "Você diz o que precisa. O Relent conversa com a outra parte e insiste com educação até resolver — ou até precisar de você.",
    waitlist: "Entrar na lista de espera",
    waitlistSubject: "Lista de espera do Relent",
    panel: {
      title: "Pedidos típicos",
      file: "relent.tasks",
      tasks: ["Remarcar uma consulta", "Cobrar um orçamento da oficina", "Pedir um documento ao síndico"],
      channel: "Canal: Telegram · e-mail em breve",
    },
    problem: {
      label: "O problema",
      lead: "Esperar resposta de prestador de serviço toma tempo e atenção.",
      rest: "Mensagens ficam sem retorno, o acompanhamento é esquecido e a pendência se arrasta por semanas.",
    },
    how: {
      label: "Como funciona",
      title: "Você aprova. Ele acompanha até o fim.",
      channels: {
        label: "Canais",
        telegram: "Telegram",
        email: "E-mail · em breve",
        other: "Outros canais · em breve",
      },
      steps: [
        { title: "Você descreve", text: "Em linguagem natural: o que precisa e com quem." },
        {
          title: "Você confirma",
          text: "O pedido vira uma tarefa com objetivo e critério de conclusão. Só começa depois que você aprova.",
        },
        {
          title: "Ele conversa e insiste",
          text: "Fala com a outra parte, lê cada resposta e manda novas mensagens no intervalo certo, por dias se for preciso.",
        },
        {
          title: "Ele conclui ou te chama",
          text: "Quando o objetivo é atingido, ele para. Diante de uma recusa ou de algo que só você decide, ele te avisa.",
        },
      ],
    },
    principles: {
      label: "Princípios",
      title: "Insistente, nunca inconveniente.",
      items: [
        {
          title: "Se apresenta como IA",
          text: "Sempre informa que é um agente de IA agindo em nome de alguém.",
        },
        {
          title: "Recusa é recusa",
          text: "Não barganha nem pressiona. A decisão volta para você.",
        },
        {
          title: "Você no controle",
          text: "Acompanhe cada conversa e pause, cancele ou assuma quando quiser.",
        },
        {
          title: "Privacidade",
          text: "Usa só os dados pessoais necessários para cada tarefa, conforme a LGPD.",
        },
      ],
    },
    byok: {
      label: "BYOK",
      title: "Use a sua própria chave.",
      text: "Você escolhe o modelo e paga direto ao provedor. Sem intermediário na sua conta de IA.",
      providersLabel: "Provedores compatíveis",
      providers: [
        { name: "Anthropic", models: "Claude" },
        { name: "OpenAI", models: "GPT" },
        { name: "Google", models: "Gemini" },
        { name: "OpenRouter", models: "Vários modelos" },
      ],
    },
    status: {
      label: "Status",
      title: "Seja avisado quando abrirmos.",
      text: "O Relent está em desenvolvimento. Entre na lista de espera e receba o convite primeiro.",
    },
  },
};

export type Dictionary = typeof pt;
