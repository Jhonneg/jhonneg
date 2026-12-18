import type { Locale } from "./config";

const en = {
  about: {
    title: "About me",
    intro: "The person and projects behind the code.",
    whoami: {
      heading: "whoami",
      story:
        "I'm Jhonne, a software developer focused on back-end work and curious about more than just making an application run: I like understanding how its parts communicate and what happens behind the interface. I started in web development, building interfaces and working with APIs. Over time, I went deeper into servers, databases, and infrastructure.",
      built:
        "That path led me to build projects ranging from a space-launch API with Node.js, MongoDB, and Docker to a multiplayer game that uses WebSockets for real-time communication. More recently, I've been exploring microservice architectures with TypeScript, messaging with RabbitMQ, and AI applications in Python, including RAG and agents that use tools.",
      goal:
        "I'm transitioning into a software development career and finishing my degree in Systems Analysis and Development. I'm looking for an opportunity as a junior developer, focused on back-end and systems integration, where I can apply this hands-on experience to real projects and keep growing alongside a team.",
    },
    stack: {
      heading: "cat stack.json",
      backend: "Back-end",
      frontend: "Front-end",
      delivery: "Testing & delivery",
      python: "Python & AI",
    },
    experience: {
      heading: "cat experience.txt",
      role: "Freelance Web Developer",
      company: "Tupi Limpeza e Pinturas",
      kind: "Paid project",
      year: "2026",
      text: "I proposed and built the company's institutional website with Next.js, TypeScript and Tailwind CSS: service pages, a gallery of completed work, WhatsApp integration and technical SEO (Metadata API, XML sitemap, Open Graph and Schema.org).",
      site: "Visit tupilimpeza.com.br",
    },
    education: {
      heading: "cat education.txt",
      course: "Systems Analysis and Development",
      school: "Faculdade Anhanguera",
      date: "Expected completion: December 2026",
    },
  },
  contact: {
    title: "Get in touch",
    primary: "Professional contact",
    other: "Other ways to connect",
    email: "Email",
    emailAction: "Send an email",
    cv: "Download CV (PT-BR)",
    linkedIn: "LinkedIn",
    linkedInAction: "View my profile",
    whatsapp: "WhatsApp",
    whatsappAction: "Open WhatsApp",
    whatsappMessage:
      "Hi Jhonne, I'd like to talk about a development opportunity.",
    discord: "Discord",
    discordHelp: "Find me on Discord",
    github: "GitHub",
    githubAction: "View repositories",
    cvTitle: "Résumé",
    cvNote: "PDF · Portuguese",
    cvAction: "Download CV",
    location: "Diadema, São Paulo, Brazil",
    newTab: "opens in a new tab",
  },
  gallery: {
    title: "Projects",
    intro:
      "Personal projects exploring APIs, full-stack applications and AI. Watch the background videos and explore the code.",
    categories: "Project categories",
    javascript: "JavaScript",
    python: "Python",
    source: "Source code",
    demo: "Open demo",
    sourceOnly: "Explore the source code",
    unavailable: "Video unavailable. You can still explore the project links.",
    empty: "No projects in this category yet.",
  },
  metadata: {
    title: "Jhonne | Full-Stack Developer",
    description:
      "Jhonne's portfolio: full-stack development with a backend focus. Explore web, real-time and Python projects and get in touch.",
    imageAlt: "Jhonne Guerra — Full-Stack Developer portfolio",
    pages: {
      about: {
        title: "About Jhonne | Full-Stack Developer",
        description:
          "Meet Jhonne, a developer in Brazil building backend and full-stack personal projects with Node.js, React and Python.",
      },
      contact: {
        title: "Contact Jhonne | Full-Stack Developer",
        description:
          "Contact Jhonne about backend or full-stack opportunities by email or LinkedIn, and download his Portuguese CV.",
      },
      projectsJs: {
        title: "JavaScript Projects | Jhonne Guerra",
        description:
          "Explore Jhonne's personal JavaScript projects, including an Express space-flight API, multiplayer Pong and full-stack applications.",
      },
      projectsPython: {
        title: "Python Projects | Jhonne Guerra",
        description:
          "Explore Jhonne's personal Python projects, including a RAG pipeline, a ReAct agent and a command-line quiz.",
      },
    },
  },
  navigation: {
    label: "Primary navigation",
    home: "Home",
    projects: "Projects",
    about: "About me",
    aboutShort: "About",
    contact: "Contact",
    github: "Jhonne on GitHub (opens in a new tab)",
    skip: "Skip to content",
  },
  language: {
    label: "Site language",
    portuguese: "Português do Brasil",
    english: "English",
    error: "Could not save your language. Please try again.",
  },
  hero: {
    eyebrow: "Developer · Brazil",
    greeting: "Hello, I'm Jhonne",
    role: "Full-Stack Developer · Backend Focused",
    description:
      "I build web applications and backend systems, from REST APIs and real-time communication to containerized services and cloud deployments. My work spans Node.js, React, Docker, and AWS, with a growing interest in distributed systems and AI.",
    projects: "View projects",
    cv: "Download CV (Portuguese)",
    headline: "I build the part of the web you don't see.",
  },
  aboutIntro: {
    eyebrow: "whoami",
    title: "A bit about me.",
    text: "I'm Jhonne, a software developer focused on back-end work. I started in web development, building interfaces and working with APIs, then went deeper into servers, databases and infrastructure. I'm finishing my degree in Systems Analysis and Development and looking for a junior developer role focused on back-end and systems integration.",
    location: "Location",
    education: "Education",
    more: "Read more about me",
  },
  featured: {
    eyebrow: "Selected work",
    title: "Explore my projects",
    all: "Browse all projects",
    demo: "Open demo",
    source: "View source — demo unavailable",
    newTab: "opens in a new tab",
  },
  lab: {
    eyebrow: "Python & AI",
    title: "Applied AI, in Python.",
    intro:
      "More and more of my time goes into Python and AI: RAG pipelines, agents that use tools, and orchestration with LangGraph and CrewAI.",
    pipeline: "RAG pipeline",
    steps: {
      load: "Load text from PDF documents",
      chunk: "Split it into chunks ready for embedding",
      embed: "Create OpenAI embeddings, with a cost estimate first",
      store: "Store vectors in ChromaDB (local) or Pinecone (cloud)",
      ask: "Ask questions about the documents in a Streamlit app",
    },
    notebooks: "Study notebooks",
    notebooksIntro: "Experiments and studies on GitHub:",
    repos: {
      "py-langgragh":
        "LangGraph chatbot with Tavily web search, persistent memory and a reflection-and-critique pattern.",
      "interview-py":
        "CrewAI interviewer and coach agents that ask a question and give feedback on the answer.",
      "py-mcp":
        "OpenAI Responses API calling remote MCP tools to fetch information from external sources.",
      "py-langchain":
        "LangChain notebooks: prompts, streaming, tools, a ReAct agent and embeddings, with OpenAI and Gemini.",
      "py-rubber-ducky":
        "A simple RAG with vector stores and OpenAI file search.",
    },
  },
  footer: {
    cta: "Let's build something together.",
    built: "Built with Next.js",
  },
  evidence: {
    title: "From endpoint to deploy.",
    api: {
      label: "REST APIs",
      text: "Node.js, Express and MongoDB, as in the Planets Express space-flight API, covered by Jest tests.",
    },
    realtime: {
      label: "Real time",
      text: "Socket.io and WebSockets in Multiplayer Pong, for real-time communication between players.",
    },
    delivery: {
      label: "Delivery",
      text: "Containers with Docker, pipelines with GitHub Actions and deployment on AWS EC2.",
    },
    ai: {
      label: "Python & AI",
      text: "A RAG pipeline with LangChain and a ReAct agent that reasons with tools.",
    },
  },
  clock: {
    title: "Local time",
  },
  glider: {
    pause: "Pause",
    play: "Play",
  },
  projects: {
    "Planets Express":
      "Space-flight application with a React interface and a Node.js/Express API, MongoDB storage, Docker and Jest tests.",
    Lina:
      "A 3D conversational orb made in React and ThreeJs",
    "Discord weather bot":
      "Discord weather bot built with Discord.js and Node.js.",
    "Face Recognition App":
      "Face-recognition app built with Next.js and the Clarifai API.",
    "Commandline Quiz game":
      "Command-line trivia quiz built with Python and HTTP requests.",
    "ReAct Agent":
      "Python ReAct agent that uses OpenAI models and tools to reason through queries.",
    "Multiplayer Pong":
      "Multiplayer game built with Node.js, Express and Socket.io for real-time communication.",
    Echoes: "In-browser music visualizer that turns songs into audio-reactive 3D landscapes, built with React, Three.js, GLSL shaders and the Web Audio API.",
    "Job Agent":
      "Personal job-search assistant: collects postings from public sources, extracts requirements with an LLM, filters and scores them with rules, and drafts CVs and cover notes from real facts only. Python, FastAPI, LangChain, PostgreSQL + pgvector and a React dashboard.",
    "RAG App":
      "Retrieval-Augmented Generation app built with Python, OpenAI and LangChain.",
  },
};

export type Dictionary = typeof en;
export type FeaturedProjectName = keyof Dictionary["projects"];

const ptBR: Dictionary = {
  about: {
    title: "Sobre mim",
    intro: "A pessoa e os projetos por trás do código.",
    whoami: {
      heading: "whoami",
      story:
        "Sou Jhonne, desenvolvedor de software com foco em back-end e uma curiosidade que vai além de fazer uma aplicação funcionar: gosto de entender como suas diferentes partes se comunicam e o que acontece por trás da interface. Comecei pelo desenvolvimento web, criando interfaces e consumindo APIs. Com o tempo, fui me aprofundando no lado dos servidores, bancos de dados e infraestrutura.",
      built:
        "Essa evolução me levou a construir desde uma API de lançamentos espaciais com Node.js, MongoDB e Docker até um jogo multiplayer com comunicação em tempo real usando WebSockets. Mais recentemente, venho explorando arquiteturas de microsserviços com TypeScript, mensageria com RabbitMQ e aplicações de IA em Python, incluindo RAG e agentes com ferramentas.",
      goal:
        "Estou em transição de carreira e concluindo minha graduação em Análise e Desenvolvimento de Sistemas. Busco uma oportunidade como desenvolvedor júnior, com foco em back-end e integração de sistemas, onde possa transformar essa experiência prática em contribuições para projetos reais e continuar evoluindo com uma equipe.",
    },
    stack: {
      heading: "cat stack.json",
      backend: "Back-end",
      frontend: "Front-end",
      delivery: "Testes e entrega",
      python: "Python e IA",
    },
    experience: {
      heading: "cat experience.txt",
      role: "Desenvolvedor Web Freelancer",
      company: "Tupi Limpeza e Pinturas",
      kind: "Projeto remunerado",
      year: "2026",
      text: "Propus e desenvolvi o site institucional da empresa com Next.js, TypeScript e Tailwind CSS: páginas de serviços, galeria de trabalhos, integração com WhatsApp e SEO técnico (Metadata API, sitemap XML, Open Graph e Schema.org).",
      site: "Visitar tupilimpeza.com.br",
    },
    education: {
      heading: "cat education.txt",
      course: "Análise e Desenvolvimento de Sistemas",
      school: "Faculdade Anhanguera",
      date: "Previsão de conclusão: dezembro de 2026",
    },
  },
  contact: {
    title: "Entre em contato",
    primary: "Contato profissional",
    other: "Outras formas de contato",
    email: "E-mail",
    emailAction: "Enviar e-mail",
    cv: "Baixar CV (PT-BR)",
    linkedIn: "LinkedIn",
    linkedInAction: "Ver meu perfil",
    whatsapp: "WhatsApp",
    whatsappAction: "Abrir WhatsApp",
    whatsappMessage:
      "Olá Jhonne, gostaria de conversar sobre uma oportunidade de desenvolvimento.",
    discord: "Discord",
    discordHelp: "Encontre-me no Discord",
    github: "GitHub",
    githubAction: "Ver repositórios",
    cvTitle: "Currículo",
    cvNote: "PDF · Português",
    cvAction: "Baixar currículo",
    location: "Diadema, São Paulo, Brasil",
    newTab: "abre em nova aba",
  },
  gallery: {
    title: "Projetos",
    intro:
      "Projetos pessoais que exploram APIs, aplicações full-stack e IA. Assista aos vídeos e explore o código.",
    categories: "Categorias de projetos",
    javascript: "JavaScript",
    python: "Python",
    source: "Código-fonte",
    demo: "Abrir demonstração",
    sourceOnly: "Explore o código-fonte",
    unavailable:
      "Vídeo indisponível. Os links do projeto continuam acessíveis.",
    empty: "Ainda não há projetos nesta categoria.",
  },
  metadata: {
    title: "Jhonne | Desenvolvedor Full-Stack",
    description:
      "Portfólio de Jhonne: desenvolvimento full-stack com foco em back-end. Conheça projetos web, em tempo real e com Python e entre em contato.",
    imageAlt: "Portfólio de Jhonne Guerra — Desenvolvedor Full-Stack",
    pages: {
      about: {
        title: "Sobre Jhonne | Desenvolvedor Full-Stack",
        description: "Conheça Jhonne, desenvolvedor no Brasil com projetos pessoais de back-end e full-stack usando Node.js, React e Python.",
      },
      contact: {
        title: "Contato | Jhonne Guerra",
        description: "Entre em contato com Jhonne para oportunidades de desenvolvimento back-end ou full-stack e baixe seu currículo em português.",
      },
      projectsJs: {
        title: "Projetos JavaScript | Jhonne Guerra",
        description: "Conheça projetos pessoais de Jhonne em JavaScript, incluindo API Express de voos espaciais, Pong multiplayer e aplicações full-stack.",
      },
      projectsPython: {
        title: "Projetos Python | Jhonne Guerra",
        description: "Conheça projetos pessoais de Jhonne em Python, incluindo pipeline RAG, agente ReAct e quiz de linha de comando.",
      },
    },
  },
  navigation: {
    label: "Navegação principal",
    home: "Início",
    projects: "Projetos",
    about: "Sobre mim",
    aboutShort: "Sobre",
    contact: "Contato",
    github: "Jhonne no GitHub (abre em nova aba)",
    skip: "Pular para o conteúdo",
  },
  language: {
    label: "Idioma do site",
    portuguese: "Português do Brasil",
    english: "English",
    error: "Não foi possível salvar o idioma. Tente novamente.",
  },
  hero: {
    eyebrow: "Desenvolvedor · Brasil",
    greeting: "Olá, sou Jhonne",
    role: "Desenvolvedor Full-Stack · Foco em Back-end",
    description:
      "Desenvolvo aplicações web e sistemas de back-end, de APIs REST e comunicação em tempo real a serviços containerizados e soluções em nuvem. Meus projetos usam Node.js, React, Docker e AWS, e tenho interesse crescente em microserviços e IA.",
    projects: "Ver projetos",
    cv: "Baixar currículo (PT-BR)",
    headline: "Construo a parte da web que você não vê.",
  },
  aboutIntro: {
    eyebrow: "whoami",
    title: "Um pouco sobre mim.",
    text: "Sou Jhonne, desenvolvedor de software com foco em back-end. Comecei pelo desenvolvimento web, criando interfaces e consumindo APIs, e fui me aprofundando em servidores, bancos de dados e infraestrutura. Estou concluindo minha graduação em Análise e Desenvolvimento de Sistemas e busco uma oportunidade como desenvolvedor júnior, com foco em back-end e integração de sistemas.",
    location: "Local",
    education: "Formação",
    more: "Saiba mais sobre mim",
  },
  featured: {
    eyebrow: "Projetos em destaque",
    title: "Conheça meus projetos",
    all: "Ver todos os projetos",
    demo: "Abrir demonstração",
    source: "Ver código — demonstração indisponível",
    newTab: "abre em nova aba",
  },
  lab: {
    eyebrow: "Python & IA",
    title: "IA aplicada, em Python.",
    intro:
      "Cada vez mais do meu tempo vai para Python e IA: pipelines RAG, agentes que usam ferramentas e orquestração com LangGraph e CrewAI.",
    pipeline: "Pipeline RAG",
    steps: {
      load: "Carrega texto de documentos PDF",
      chunk: "Divide em trechos prontos para embedding",
      embed: "Gera embeddings da OpenAI, com estimativa de custo antes",
      store: "Armazena vetores no ChromaDB (local) ou Pinecone (nuvem)",
      ask: "Responde perguntas sobre os documentos em um app Streamlit",
    },
    notebooks: "Notebooks de estudo",
    notebooksIntro: "Experimentos e estudos no GitHub:",
    repos: {
      "py-langgragh":
        "Chatbot com LangGraph, busca web com Tavily, memória persistente e padrão de reflexão e crítica.",
      "interview-py":
        "Agentes de entrevistador e coach com CrewAI que fazem uma pergunta e avaliam a resposta.",
      "py-mcp":
        "API Responses da OpenAI chamando ferramentas MCP remotas para buscar informações externas.",
      "py-langchain":
        "Notebooks de LangChain: prompts, streaming, ferramentas, agente ReAct e embeddings, com OpenAI e Gemini.",
      "py-rubber-ducky":
        "Um RAG simples com vector stores e o file search da OpenAI.",
    },
  },
  footer: {
    cta: "Vamos construir algo juntos.",
    built: "Feito com Next.js",
  },
  evidence: {
    title: "Do endpoint ao deploy.",
    api: {
      label: "APIs REST",
      text: "Node.js, Express e MongoDB, como na API de voos espaciais do Planets Express, coberta por testes com Jest.",
    },
    realtime: {
      label: "Tempo real",
      text: "Socket.io e WebSockets no Multiplayer Pong, para comunicação em tempo real entre jogadores.",
    },
    delivery: {
      label: "Entrega",
      text: "Contêineres com Docker, pipelines com GitHub Actions e deploy na AWS EC2.",
    },
    ai: {
      label: "Python & IA",
      text: "Um pipeline RAG com LangChain e um agente ReAct que raciocina usando ferramentas.",
    },
  },
  clock: {
    title: "Horário local",
  },
  glider: {
    pause: "Pausar",
    play: "Play",
  },
  projects: {
    "Planets Express":
      "Aplicação de voos espaciais com interface em React e API Node.js/Express, armazenamento em MongoDB, Docker e testes com Jest.",
    Lina:
      "Um orbe 3D conversacional feito com React e ThreeJs",
    "Discord weather bot":
      "Bot de previsão do tempo para Discord desenvolvido com Discord.js e Node.js.",
    "Face Recognition App":
      "Aplicação de reconhecimento facial desenvolvida com Next.js e a API Clarifai.",
    "Commandline Quiz game":
      "Quiz de perguntas e respostas no terminal, desenvolvido com Python e requisições HTTP.",
    "ReAct Agent":
      "Agente ReAct em Python desenvolvido do zero que usa modelos da OpenAI e ferramentas para resolver consultas.",
    "Multiplayer Pong":
      "Jogo multiplayer desenvolvido com Node.js, Express e Socket.io para comunicação em tempo real.",
    Echoes: "Visualizador musical que roda no navegador e transforma músicas em paisagens 3D que reagem ao áudio, com React, Three.js, shaders GLSL e Web Audio API.",
    "Job Agent":
      "Assistente pessoal de busca de vagas: coleta vagas de fontes públicas, extrai os requisitos com um LLM, filtra e pontua com regras e prepara rascunhos de CV e carta a partir de dados reais. Python, FastAPI, LangChain, PostgreSQL + pgvector e painel em React.",
    "RAG App":
      "Aplicação de geração aumentada por recuperação (RAG), desenvolvida com Python, OpenAI e LangChain.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = {
  "pt-BR": ptBR,
  en,
};
