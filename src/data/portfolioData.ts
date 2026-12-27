export type SectionId = "home" | "projects" | "education" | "labs" | "writing";

export interface TechItem {
  label: string;
  iconId?: string;
}

export interface SocialLink {
  id: "x" | "instagram" | "email";
  label: string;
  href: string;
  external?: boolean;
}

export interface ExperienceItem {
  id: string;
  monogram: string;
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
  tools: TechItem[];
}

export interface ShowcaseItem {
  eyebrow: string;
  category: string;
  title: string;
  description: string;
  targetSection: SectionId;
  targetId?: string;
  stack: TechItem[];
}

export type ProjectCategory = "Backend" | "Full-Stack";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  architectureNotes: readonly string[];
  repoOrStatus: string;
}

export const projects = [
  {
    id: "ludo-backend",
    slug: "ludo-backend",
    title: "Ludo Backend",
    category: "Backend",
    role: "Backend Engineer",
    summary:
      "Dockerized real-time multiplayer Ludo backend built with Node.js, Express, and MongoDB, deployed on AWS EC2.",
    highlights: [
      "Built multiplayer game services with Node.js, Express, Socket.IO, MongoDB 8.0, and Redis 8.10.",
      "Implemented email OTP authentication with Brevo transactional email.",
    ],
    stack: [
      "Node.js",
      "Express",
      "MongoDB 8.0",
      "Redis 8.10",
      "Socket.IO",
      "Docker",
      "AWS EC2",
      "Brevo",
    ],
    architectureNotes: [
      "Node.js and Express backend containerized with Docker and deployed to AWS EC2.",
      "Uses MongoDB 8.0 for persistence and Redis 8.10 for real-time state/caching.",
      "Real-time multiplayer communication uses Socket.IO.",
      "Email OTP authentication uses Brevo transactional email.",
    ],
    repoOrStatus: "Private repository",
  },
  {
    id: "burraco-plus",
    slug: "burraco-plus",
    title: "Burraco Card Backend",
    category: "Backend",
    role: "Backend Engineer",
    summary:
      "Real-time multiplayer card-game backend built with Node.js, Express, and MongoDB, with social, competitive, and economy features.",
    highlights: [
      "Implemented Node.js, Express, and MongoDB services with Socket.IO state synchronization, special badges, and elite team management.",
      "Built Arab-country contribution leaderboards, coin-shop and subscription economies, and tournament schedulers.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Socket.IO"],
    architectureNotes: [
      "Node.js and Express backend backed by MongoDB.",
      "Real-time multiplayer game state is synchronized with Socket.IO.",
      "Includes team and badge features, contribution leaderboards, virtual economies, and tournament scheduling.",
    ],
    repoOrStatus: "Buracco Plus; repository not provided",
  },
  {
    id: "royal-baloot",
    slug: "royal-baloot",
    title: "Baloot Card Backend",
    category: "Backend",
    role: "Backend Engineer",
    summary:
      "Hybrid PHP and Node.js backend for live multiplayer Baloot on a Linux VPS.",
    highlights: [
      "Deployed PHP 7.4 and Node.js services with Nginx, PHP-FPM, MySQL, MongoDB, and PM2.",
      "Supported deep-link integration, game economies, and live match state management.",
    ],
    stack: ["PHP 7.4", "Node.js", "Nginx", "PHP-FPM", "MySQL", "MongoDB", "PM2", "Linux VPS"],
    architectureNotes: [
      "Hybrid PHP and Node.js services deployed on a Linux VPS.",
      "Uses Nginx and PHP-FPM alongside PM2-managed Node.js services.",
      "Supports deep links, game economies, and live match state management.",
    ],
    repoOrStatus: "Royal Baloot; repository not provided",
  },
  {
    id: "kora",
    slug: "kora",
    title: "Kora — Voice AI Calling Platform",
    category: "Full-Stack",
    role: "Full-Stack Engineer",
    summary:
      "Full-stack voice AI platform for agencies, with a React dashboard, FastAPI services, and real-time browser demo calls.",
    highlights: [
      "Built REST and WebSocket services for voice-agent configuration and real-time browser demo calls using Pipecat.",
      "Implemented modular storage with in-memory and MongoDB backends, plus Redis for ephemeral state.",
      "Added asynchronous workflows and a mock speech pipeline for local testing without paid provider accounts.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Pipecat",
      "LangGraph",
      "Taskiq",
      "MongoDB",
      "Redis",
      "React",
      "Vite",
      "Tailwind CSS",
    ],
    architectureNotes: [
      "FastAPI provides REST endpoints and a WebSocket voice gateway.",
      "Pipecat powers the voice pipeline; mock speech providers support local browser demos.",
      "Storage uses repository protocols with in-memory and MongoDB implementations, plus optional Redis.",
      "A Taskiq worker runs asynchronous jobs and LangGraph workflows.",
    ],
    repoOrStatus: "github.com/krisn2/Kora",
  },
  {
    id: "ride-hailing",
    slug: "ride-hailing",
    title: "Ride-Hailing Web Application",
    category: "Full-Stack",
    role: "Full-Stack Engineer",
    summary:
      "Full-stack ride-hailing application for matching riders and captains, requesting rides, and tracking trip status.",
    highlights: [
      "Built separate rider and captain flows with JWT authentication and vehicle profiles.",
      "Implemented fare estimates, map-based location search, and real-time ride updates with Socket.IO.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "JWT",
      "Google Maps API",
      "Tailwind CSS",
    ],
    architectureNotes: [
      "Express API with MongoDB models for users, captains, and rides.",
      "React frontend supports rider and captain experiences.",
      "Maps services provide location suggestions, coordinates, distance, and duration.",
      "Socket.IO supports live ride updates between the client and server.",
    ],
    repoOrStatus: "krisn2/ride-hailing",
  },
] as const satisfies readonly Project[];

export interface EducationItem {
  monogram: string;
  school: string;
  degree: string;
  period: string;
  location: string;
}

export interface AiLabItem {
  eyebrow: string;
  badge: string;
  title: string;
  description: string;
  codeRefs?: string[];
  stack: TechItem[];
  link?: {
    label: string;
    href: string;
  };
  note?: string;
}

export type WritingBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "formula";
      title: string;
      formula: string;
      outputRange: string;
      useCase: string;
      whyAccurate: string;
    };

export interface Certification {
  title: string;
  issuer: string;
  credentialUrl: string | null;
  imageSrc: string | null;
}

export interface WritingPost {
  id: string;
  publishedAt: string | null; // YYYY-MM-DD once confirmed
  coverSrc: string;
  coverAlt: string;
  title: string;
  excerpt: string;
  tag: string;
  blocks: WritingBlock[];
}

export const WRITING_FALLBACK_COVER = "/assets/writing/sample.png";

export const portfolioData = {
  meta: {
    siteName: "Krishna Sarone",
    title: "Krishna Sarone | Software Engineer | Real-Time Systems & Applied AI",
    description:
      "Krishna Sarone, software engineer at Knick Global. I build real-time multiplayer backends, full-stack applications and voice AI tools.",
    location: "Based in Chhatrapati Sambhajinagar, Maharashtra, India",
    timezone: "Asia/Kolkata",
    email: "krishnasarone08@gmail.com",
    phone: "+919359848364",
    github: "https://github.com/krisn2",
    huggingface: "https://huggingface.co/krishnasarone/loot-drop-qwen2.5-3b-analyst",
  },

  nav: [
    { id: "home" as SectionId, label: "Home", tip: "Home" },
    { id: "projects" as SectionId, label: "Projects", tip: "Projects" },
    { id: "education" as SectionId, label: "Education", tip: "Education" },
    { id: "labs" as SectionId, label: "AI Lab", tip: "AI Lab" },
    { id: "writing" as SectionId, label: "Writing", tip: "Writing" },
  ],

  hero: {
    posterSrc: "/assets/poster.jpg",
    posterAlt: "A black hole encircled by a luminous accretion disk",
    videoSrc: "/assets/11.mp4",
    greetingPrefix: "Hi, I’m ",
    name: "Krishna",
    role: "software engineer",
    greetingSuffix: " building real-time systems and AI tools.",
    reachPrefix: "Reach out to me",
    reachSuffix: "I’m building at Knick Global, and open to work.",
    avatar: {
      idle: "/assets/idle.png",
      laugh1: "/assets/laugh1.png",
      laugh2: "/assets/laugh2.png",
      alt: "Krishna pixel avatar",
      buttonLabel: "Say hi to Krishna",
    },
    socials: [
      {
        id: "x",
        label: "X",
        href: "https://x.com/KrishnSarone",
        external: true,
      },
      {
        id: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/krisn.sarone/",
        external: true,
      },
      {
        id: "email",
        label: "Email",
        href: "mailto:krishnasarone08@gmail.com",
        external: false,
      },
    ] as SocialLink[],
  },

  experience: {
    heading: "Experience",
    items: [
      {
        id: "exp-panel-1",
        monogram: "KG",
        company: "Knick Global",
        companyUrl: "https://knickglobal.com/",
        role: "Full-Stack Developer",
        period: "October 2025 – Present",
        location: "Remote",
        description:
          "I build multiplayer backends that scale automatically, distributed queues, and workflows powered by fine-tuned language models.",
        bullets: [
          "Built real-time multiplayer game backends without Express for high-concurrency card and board games.",
          "Engineered distributed queues and asynchronous pipelines powered by Redis and BullMQ.",
          "Fine-tuned and published an applied AI analyst model on Hugging Face.",
        ],
        tools: [
          { label: "Node.js", iconId: "i-nodejs" },
          { label: "Redis", iconId: "i-redis" },
          { label: "BullMQ", iconId: "i-bullmq" },
          { label: "MongoDB", iconId: "i-mongodb" },
          { label: "PostgreSQL", iconId: "i-postgresql" },
          { label: "WebSockets", iconId: "i-websockets" },
          { label: "Docker", iconId: "i-docker" },
        ],
      },
    ] as ExperienceItem[],
  },

  showcase: {
    heading: "Selected work",
    items: [
      {
        eyebrow: "01 / Backend",
        category: "Backend Engineer",
        title: "Ludo Backend",
        description:
          "Dockerized real-time multiplayer Ludo backend built with Node.js, Express, and MongoDB, deployed on AWS EC2.",
        targetSection: "projects",
        targetId: "project-ludo-backend",
        stack: [
          { label: "Node.js", iconId: "i-nodejs" },
          { label: "Express" },
          { label: "MongoDB 8.0", iconId: "i-mongodb" },
          { label: "Redis 8.10", iconId: "i-redis" },
        ],
      },
      {
        eyebrow: "02 / Backend",
        category: "Backend Engineer",
        title: "Burraco Card Backend",
        description:
          "Real-time multiplayer card-game backend built with Node.js, Express, and MongoDB, with social, competitive, and economy features.",
        targetSection: "projects",
        targetId: "project-burraco-plus",
        stack: [
          { label: "Node.js", iconId: "i-nodejs" },
          { label: "Express" },
          { label: "MongoDB", iconId: "i-mongodb" },
          { label: "Socket.IO", iconId: "i-websockets" },
        ],
      },
      {
        eyebrow: "03 / Backend",
        category: "Backend Engineer",
        title: "Baloot Card Backend",
        description:
          "Hybrid PHP and Node.js backend for live multiplayer Baloot on a Linux VPS.",
        targetSection: "projects",
        targetId: "project-royal-baloot",
        stack: [
          { label: "PHP 7.4" },
          { label: "Node.js", iconId: "i-nodejs" },
          { label: "MongoDB", iconId: "i-mongodb" },
          { label: "Linux VPS", iconId: "i-linux" },
        ],
      },
      {
        eyebrow: "04 / Full-Stack",
        category: "Voice AI",
        title: "Kora — Voice AI Calling Platform",
        description:
          "Full-stack voice AI platform for agencies, with a React dashboard, FastAPI services, and real-time browser demo calls.",
        targetSection: "projects",
        targetId: "project-kora",
        stack: [
          { label: "Python", iconId: "i-python" },
          { label: "FastAPI" },
          { label: "Pipecat" },
          { label: "React", iconId: "i-react" },
        ],
      },
      {
        eyebrow: "05 / Full-Stack",
        category: "Full-Stack Engineer",
        title: "Ride-Hailing Web Application",
        description:
          "Full-stack ride-hailing application for matching riders and captains, requesting rides, and tracking trip status.",
        targetSection: "projects",
        targetId: "project-ride-hailing",
        stack: [
          { label: "React", iconId: "i-react" },
          { label: "Node.js", iconId: "i-nodejs" },
          { label: "MongoDB", iconId: "i-mongodb" },
          { label: "Socket.IO", iconId: "i-websockets" },
        ],
      },
    ] as ShowcaseItem[],
  },

  projects: {
    heading: "Projects",
    lead: "Real-time multiplayer game backends, full-stack web applications, and voice AI.",
    items: projects,
  },

  education: {
    heading: "Education",
    lead: "Academic background, certifications, and core engineering stack.",
    degrees: [
      {
        monogram: "DB",
        school: "Dr. Babasaheb Ambedkar Marathwada University (Dr. BAMU)",
        degree: "Bachelor of Computer Science (BCS)",
        period: "2022–2025",
        location: "Chhatrapati Sambhajinagar",
      },
    ] as EducationItem[],
    certificationsHeading: "Certifications",
    certifications: [
      {
        title: "MERN Stack",
        issuer: "Harkirat Cohort",
        credentialUrl: null,
        imageSrc: null,
      },
      {
        title: "Python for Data Science, AI & Development",
        issuer: "IBM / Coursera",
        credentialUrl: null,
        imageSrc: null,
      },
      {
        title: "The Ultimate Guide to Rust Programming",
        issuer: "Educative",
        credentialUrl: null,
        imageSrc: null,
      },
    ] as Certification[],
    skillsHeading: "Skills & Tools",
    skills: [
      { label: "Node.js", iconId: "i-nodejs" },
      { label: "Redis", iconId: "i-redis" },
      { label: "BullMQ", iconId: "i-bullmq" },
      { label: "MongoDB", iconId: "i-mongodb" },
      { label: "PostgreSQL", iconId: "i-postgresql" },
      { label: "WebSockets", iconId: "i-websockets" },
      { label: "Docker", iconId: "i-docker" },
      { label: "JavaScript", iconId: "i-javascript" },
      { label: "Python", iconId: "i-python" },
      { label: "Rust", iconId: "i-rust" },
      { label: "React", iconId: "i-react" },
      { label: "Next.js", iconId: "i-nextjs" },
      { label: "Tailwind CSS", iconId: "i-tailwind" },
      { label: "AWS", iconId: "i-aws" },
      { label: "Google Cloud", iconId: "i-gcp" },
      { label: "Git", iconId: "i-git" },
      { label: "GitHub Actions", iconId: "i-githubactions" },
      { label: "Linux", iconId: "i-linux" },
    ] as TechItem[],
  },

  aiLab: {
    heading: "AI Lab",
    lead: "Fine-tuned models, context architectures, and ongoing ML research.",
    items: [
      {
        eyebrow: "01 / Fine-Tuned Model",
        badge: "Published · Hugging Face",
        title: "Loot Drop — Startup Post-Mortem Analyst (Fine-Tuned Qwen2.5-3B)",
        description:
          "Fine-tuned an open-weight Qwen2.5-3B model using LoRA on Kaggle to analyze startup post-mortems, extract failure patterns, and generate structured root-cause breakdowns. Published both the merged model and LoRA adapter (krishnasarone/loot-drop-qwen2.5-3b-analyst) on Hugging Face Hub.",
        stack: [
          { label: "Qwen2.5-3B" },
          { label: "LoRA" },
          { label: "PyTorch" },
          { label: "Transformers" },
          { label: "Kaggle" },
          { label: "Hugging Face" },
        ],
        link: {
          label: "Hugging Face ↗",
          href: "https://huggingface.co/krishnasarone/loot-drop-qwen2.5-3b-analyst",
        },
      },
      {
        eyebrow: "02 / Context Architecture",
        badge: "In Progress · Active Research",
        title: "Hybrid Context Model (LLM + NCM Architecture)",
        description:
          "Designing and building a hybrid context management architecture that pairs Large Language Models (LLMs) with a Neural Context Module (NCM) to retain long-horizon state, compress conversational/task memory, and improve multi-step reasoning efficiency without blowing up prompt context windows.",
        stack: [
          { label: "Python", iconId: "i-python" },
          { label: "PyTorch" },
          { label: "LLM" },
          { label: "Neural Context Module (NCM)" },
          { label: "Context Compression" },
        ],
        note: "Currently in active development — architecture benchmarks and weights coming soon.",
      },
    ] as AiLabItem[],
  },

  writing: {
    heading: "Writing",
    lead: "Thoughts on neural networks, backend debugging, and software engineering.",
    posts: [
      {
        id: "activation-functions",
        publishedAt: null,
        coverSrc: "/assets/writing/sample.png",
        coverAlt: "",
        tag: "Machine Learning",
        title: "Why Do We Use Different Activation Functions in Neural Networks?",
        excerpt:
          "Ever wondered why there are so many choices for activation functions like Sigmoid, Tanh, ReLU, and Softmax?",
        blocks: [
          {
            type: "paragraph",
            text: "Ever wondered why there are so many choices for activation functions like Sigmoid, Tanh, ReLU, and Softmax? Each one isn't just a random pick; they have unique mathematical behaviors and are better suited to specific use cases!",
          },
          {
            type: "paragraph",
            text: "We choose them based on crucial criteria:",
          },
          {
            type: "list",
            items: [
              "Non-linearity: Helps the network learn complex, non-linear patterns.",
              "Gradient Behavior: How they behave during backpropagation (critical for avoiding vanishing/exploding gradients).",
              "Speed & Simplicity: How fast they compute.",
              "Range of Output: Whether outputs are [0,1], [-1,1], or unbounded.",
              "Use-case Fit: Are we doing binary classification, multi-class, or regression?",
            ],
          },
          {
            type: "subheading",
            text: "Let’s dive into some of the most common ones (visually & logically):",
          },
          {
            type: "formula",
            title: "1. Sigmoid",
            formula: "σ(z) = 1 / (1 + e⁻ᶻ)",
            outputRange: "(0, 1)",
            useCase: "Binary classification (yes/no).",
            whyAccurate:
              "Acts as a soft 'yes/no' decision-maker, great for probabilistic outputs.",
          },
          {
            type: "formula",
            title: "2. Tanh (Hyperbolic Tangent)",
            formula: "tanh(z) = (eᶻ - e⁻ᶻ) / (eᶻ + e⁻ᶻ)",
            outputRange: "(-1, 1)",
            useCase: "Better alternative to sigmoid in hidden layers.",
            whyAccurate:
              "Centered around 0, which often helps optimization, and more expressive than Sigmoid.",
          },
          {
            type: "formula",
            title: "3. ReLU (Rectified Linear Unit)",
            formula: "ReLU(z) = max(0, z)",
            outputRange: "[0, ∞)",
            useCase: "Default in hidden layers for deep learning.",
            whyAccurate:
              "Super fast, promotes sparse activation, and avoids vanishing gradients for positive inputs. Battle-tested in deep CNNs!",
          },
          {
            type: "formula",
            title: "4. Leaky ReLU",
            formula: "LeakyReLU(z) = max(0.01z, z)",
            outputRange: "(-∞, ∞)",
            useCase: "Fix for 'dead ReLUs.'",
            whyAccurate:
              "Keeps small gradients even for negative inputs, preventing neurons from dying during training.",
          },
          {
            type: "formula",
            title: "5. Softmax",
            formula: "softmax(zᵢ) = eᶻⁱ / Σⱼ eᶻʲ",
            outputRange: "(0, 1), sums to 1.",
            useCase: "Final layer for multi-class classification.",
            whyAccurate:
              "Ensures each output is a probability, and all probabilities sum to 1 — perfect for tasks like classifying 'cat, dog, horse.'",
          },
          {
            type: "subheading",
            text: "So… How Do We Know These Work?",
          },
          {
            type: "list",
            items: [
              "Theoretical Justification: Differentiability for gradient-based optimization and ability to model non-linearities.",
              "Empirical Results: Consistently perform well across thousands of tasks and benchmarked on large datasets.",
              "Training Behavior: Enable stable learning by preventing exploding/vanishing gradients and providing good gradients for backpropagation.",
            ],
          },
        ],
      },
      {
        id: "baloot-burraco-migration",
        publishedAt: null,
        coverSrc: "/assets/writing/sample.png",
        coverAlt: "",
        tag: "Backend Engineering",
        title: "Migrating Baloot & Burraco Backends: Hunting Down Memory Leaks",
        excerpt:
          "For the past two months, I've been deep in the trenches working on two card game backends: Burraco and Baloot.",
        blocks: [
          {
            type: "paragraph",
            text: "Today was one of those days that reminds me why backend development can be both challenging and rewarding.",
          },
          {
            type: "paragraph",
            text: "For the past two months, I've been deep in the trenches working on two card game backends: Burraco (built from scratch) and Baloot (legacy migration). The client wanted to migrate their old Baloot game onto the new Burraco instance, which turned into quite the adventure.",
          },
          {
            type: "subheading",
            text: "The challenges:",
          },
          {
            type: "list",
            items: [
              "Shifting all production code to a new server",
              "Implementing caching for the Baloot server",
              "Setting up a PHP 2019 server (particularly painful when you come from Node/Go/Rust!)",
              "Running two Node servers for Baloot with deprecated function warnings",
            ],
          },
          {
            type: "paragraph",
            text: "Just when I thought everything was working, the Node servers started crashing after 30 seconds. After digging through code I discovered the culprit: memory leaks that had been hiding in the old codebase.",
          },
          {
            type: "paragraph",
            text: "Sometimes the hardest bugs are the ones that have been there all along, just waiting for a new environment to surface them.",
          },
          {
            type: "paragraph",
            text: "Days like this test your patience and problem-solving skills, but they also remind you why we do what we do. Every solved problem is a step forward.",
          },
        ],
      },
      {
        id: "ai-software-engineer",
        publishedAt: null,
        coverSrc: "/assets/writing/sample.png",
        coverAlt: "",
        tag: "Engineering & AI",
        title: "Can AI Take a Software Engineer’s Job? Let’s Talk Nuance.",
        excerpt:
          "There’s a lot of noise around AI 'replacing' developers—but here’s the truth: AI is not replacing software engineers.",
        blocks: [
          {
            type: "paragraph",
            text: "There’s a lot of noise around AI 'replacing' developers—but here’s the truth:",
          },
          {
            type: "paragraph",
            text: "AI is not replacing software engineers. It’s reshaping the role.",
          },
          {
            type: "subheading",
            text: "Here’s why we won’t be replaced anytime soon:",
          },
          {
            type: "list",
            items: [
              "Creativity & Innovation: Engineering is about solving problems, not just writing code. It takes imagination, empathy, and critical thinking—areas where AI still falls short.",
              "Understanding Context: Software isn’t built in a vacuum. Real-world development involves understanding messy business logic, edge cases, and user behavior. AI can’t match human context-awareness (yet).",
              "System Design & Architecture: Architecting scalable, secure, and maintainable systems requires trade-offs, intuition, and long-term thinking. These are complex decisions, not autocomplete prompts.",
              "Debugging the Unknown: AI can suggest fixes, but deep bugs often require system-wide thinking, pattern recognition, and a sixth sense built over years of experience.",
              "Collaboration & Communication: Engineers collaborate with designers, product teams, clients, and each other. AI doesn’t join Zoom calls, clarify vague requirements, or handle stakeholder feedback.",
              "Ethics & Responsibility: When something goes wrong, who’s accountable? We are. Engineering isn't just technical—it’s a moral responsibility.",
            ],
          },
          {
            type: "subheading",
            text: "The future?",
          },
          {
            type: "paragraph",
            text: "AI will augment, not replace. Engineers who embrace it will become more powerful, not obsolete.",
          },
          {
            type: "paragraph",
            text: "The takeaway: Adapt. Learn. Lead. The best engineers won’t compete against AI—they’ll collaborate with it.",
          },
        ],
      },
    ] as WritingPost[],
  },

  footer: {
    greetingPrefix: "Say hello — ",
    links: [
      { label: "GitHub", href: "https://github.com/krisn2", external: true },
      { label: "Phone", href: "tel:+919359848364", external: false },
      {
        label: "Hugging Face",
        href: "https://huggingface.co/krishnasarone/loot-drop-qwen2.5-3b-analyst",
        external: true,
      },
    ],
  },
};
