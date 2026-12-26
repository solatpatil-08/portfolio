/**
 * The single source of truth for portfolio facts used by the site, project showcases, and chatbot.
 *
 * Update this file when Pratap's profile, work, availability, or contact details change.
 * The chatbot and project views are strictly grounded in the information defined here.
 */

export type ProjectCategory = 'Full-Stack' | 'AI / ML' | 'Cloud / DevOps' | 'Java Systems' | 'Web'

export interface ProjectDetail {
  id: string
  name: string
  shortName: string
  category: ProjectCategory
  categoryLabel: string
  featured?: boolean
  year?: string
  summary: string
  description: string
  challenge: string
  solution: string
  stack: string[]
  keyFeatures: string[]
  highlights: string[]
  metric: string
  image: string
  links: {
    github?: string
    demo?: string
    statusNote: string
    isProprietary?: boolean
  }
}

export interface ChatLinkAction {
  label: string
  href: string
  external?: boolean
}

export interface ChatProjectPreview {
  id: string
  name: string
  categoryLabel: string
  metric: string
  image: string
  stack: string[]
  github?: string
  demo?: string
}

export interface ChatStructuredResponse {
  reply: string
  suggestedPrompts: string[]
  relatedLinks: ChatLinkAction[]
  projectCard?: ChatProjectPreview
}

export const portfolioData = {
  profile: {
    name: 'Pratap Solat',
    role: 'Software Developer / Full-Stack Engineer',
    headline: 'I build thoughtful, scalable digital products.',
    bio: 'Computer Science graduate with professional experience developing production-grade web, mobile, cloud, and AI-powered applications using Java, Spring Boot, React, TypeScript, Python, Docker, and Flutter. Focused on building responsive, high-performance systems with clean architectures.',
    summary:
      'Computer Science graduate with hands-on experience building web, mobile, cloud CI/CD, and AI/ML applications using Java, Spring Boot, React, TypeScript, Python, Docker, and Flutter.',
  },
  availability: {
    badge: 'Available for Software Engineer & Full-Stack Roles',
    status: 'Open to Software Engineer, Java Developer, and Full-Stack opportunities.',
    details:
      'Pratap is actively seeking an entry-level Software Engineer, Java Developer, or Full-Stack Engineer role in Pune, India or remote.',
  },
  contact: {
    email: 'solatpratap@gmail.com',
    phone: '+91-9022961780',
    location: 'Pune, Maharashtra, India',
    timezone: 'IST (UTC+5:30)',
    github: 'https://github.com/solatpatil-08',
    linkedin: 'https://linkedin.com/in/pratap-solat/',
    mapsUrl: 'https://maps.google.com/?q=Pune,India',
  },
  capabilities: [
    {
      category: 'Frontend & Web UIs',
      description: 'Building accessible, fluid, and component-driven web & desktop interfaces.',
      skills: [
        'React.js',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'Electron',
        'Material UI',
        'HTML5',
      ],
    },
    {
      category: 'Backend & Core APIs',
      description: 'Designing robust services, ORM layers, RESTful endpoints, and real-time systems.',
      skills: [
        'Java',
        'Spring Boot',
        'Hibernate',
        'Python',
        'FastAPI',
        'Django',
        'WebSockets',
        'RESTful APIs',
      ],
    },
    {
      category: 'AI, ML & Data Systems',
      description: 'Predictive modeling, local LLM assistants, and relational/document databases.',
      skills: [
        'Scikit-learn',
        'Pandas',
        'Streamlit',
        'Ollama',
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'SQLite',
      ],
    },
    {
      category: 'Cloud, Security & DevOps',
      description: 'Containerized pipelines, reverse proxies, observability, and secure auth.',
      skills: [
        'Docker',
        'AWS',
        'Nginx',
        'GitHub Actions',
        'Prometheus',
        'Grafana',
        'JWT Authentication',
        'Git',
      ],
    },
  ],
  workingProcess: [
    {
      step: '01',
      title: 'Discovery & Architecture',
      description:
        'Analyzing requirements, defining database schemas, establishing RESTful API contracts, and planning modular architecture before writing code.',
    },
    {
      step: '02',
      title: 'Clean-Code Build',
      description:
        'Developing type-safe frontend components and decoupled backend services adhering to SOLID principles and separation of concerns.',
    },
    {
      step: '03',
      title: 'Testing & QA Optimization',
      description:
        'Automated unit testing (JUnit, Pytest), API latency validation (sub-200ms targets), authentication security, and accessibility checks.',
    },
    {
      step: '04',
      title: 'CI/CD & Observability',
      description:
        'Containerizing services with Docker, automating builds, deploying behind Nginx, and monitoring runtime health with Prometheus and Grafana.',
    },
  ],
  experience: [
    {
      role: 'Software Developer Engineer (SDE)',
      company: 'NBK Software Solutions',
      location: 'Pune, India',
      period: 'October 2025 to March 2026',
      duration: '6 Months',
      highlights: [
        'Built a Digital Gatepass Application with Flutter and Spring Boot, replacing manual paper check-ins for more than 100 daily transactions and reducing processing time by about 60%.',
        'Designed and consumed more than 10 RESTful APIs for real-time bi-directional data exchange between Flutter clients and Spring Boot services.',
        'Implemented secure JWT-based authentication and role-based access control (RBAC) for administrative monitoring dashboards.',
        'Participated actively across the full SDLC: requirements analysis, database schema design, cross-browser/device testing, and production deployment.',
      ],
      technologies: ['Flutter', 'Java', 'Spring Boot', 'MySQL', 'JWT', 'REST APIs', 'Agile'],
    },
  ],
  education: {
    degree: 'Bachelor of Computer Science (BCS)',
    institution: 'Dr. Babasaheb Ambedkar Marathwada University',
    location: 'Pune, India',
    year: '2025',
    cgpa: '7.8 / 10',
  },
  certifications: [
    { title: 'Full Stack Java with Angular', provider: 'Symbiosis Skill & Professional University' },
    { title: 'Generative AI Literacy', provider: 'NASSCOM, FutureSkills Prime' },
    { title: 'Enterprise Design Thinking Practitioner', provider: 'IBM SkillsBuild' },
    { title: 'LLM for Young Developers', provider: 'NASSCOM & Meta' },
    { title: 'AI Skills Passport', provider: 'EY & Microsoft' },
  ],
  projects: [
    {
      id: 'cloud-deploy',
      name: 'CloudDeploy — AWS Containerized CI/CD Platform',
      shortName: 'CloudDeploy',
      category: 'Cloud / DevOps',
      categoryLabel: 'Cloud & DevOps',
      featured: true,
      year: '2026',
      summary:
        'An industry-grade deployment pipeline packaging a Spring Boot 4 / Java 21 API with multi-stage Docker builds, Nginx reverse proxy, zero-SSH AWS SSM deployment, and Prometheus/Grafana observability.',
      description:
        'Architected a production-style deployment platform showcasing end-to-end cloud engineering. Features a stateless JWT-secured Task Manager REST API built with Java 21 and Spring Boot 4 backed by PostgreSQL 16 and Flyway migrations, packaged into hardened non-root multi-stage Docker images, fronted by an Nginx rate-limited reverse proxy, and instrumented with Micrometer, Prometheus, Grafana, and Node Exporter.',
      challenge:
        'Manual server deployments, open SSH ports, unmonitored APIs, and inconsistent runtime environments make backend services fragile, hard to scale, and risky to release.',
      solution:
        'Designed a containerized Compose architecture with multi-stage Alpine Docker builds running under an unprivileged user, Nginx rate limiting (5 req/s auth, 20 req/s API) blocking public actuator access, Flyway schema versioning, and a zero-SSH AWS EC2/ECR deployment model powered by Systems Manager and GitHub Actions.',
      stack: [
        'Java',
        'Spring Boot',
        'Docker',
        'AWS',
        'Nginx',
        'PostgreSQL',
        'Flyway',
        'Prometheus',
        'Grafana',
        'GitHub Actions',
        'JWT',
      ],
      keyFeatures: [
        'Multi-stage hardened Dockerfile running Spring Boot 4 / Java 21 as a non-root user.',
        'Nginx 1.27 reverse proxy with strict rate limiting (5 req/s auth, 20 req/s API) and actuator isolation.',
        'Stateless JWT authentication (HMAC-SHA256) with BCrypt hashing and user-scoped task isolation.',
        'Flyway database migrations with indexed PostgreSQL 16 schemas and paginated dynamic filtering.',
        'Full observability stack integrating Micrometer, Prometheus 2.53, Grafana 11.1, and JSON Logback logs.',
      ],
      highlights: [
        'Built zero-SSH AWS Systems Manager architecture with ECR image rollout and Compose orchestration.',
        'Enforced layered security perimeter with Nginx rate limits and Spring Security 7.2 stateless JWT auth.',
        'Instrumented real-time metrics dashboards tracking JVM health, latency, and host telemetry.',
      ],
      metric: 'Zero-SSH AWS & Observability',
      image: '/projects/cloud-deploy.svg',
      links: {
        github: 'https://github.com/solatpatil-08/Cloud-Deploy',
        statusNote: 'Open-Source Cloud & DevOps Project (Active phased rollout on GitHub).',
        isProprietary: false,
      },
    },
    {
      id: 'aura',
      name: 'AURA — Local-First AI Desktop Assistant',
      shortName: 'AURA',
      category: 'AI / ML',
      categoryLabel: 'AI / ML & Desktop',
      featured: true,
      year: '2026',
      summary:
        'A privacy-first Windows desktop AI assistant featuring local Ollama reasoning, on-device voice interaction (faster-whisper + Piper TTS), animated avatar, persistent memory, and permission-controlled automation.',
      description:
        'Engineered AURA (Autonomous Utility, Reasoning and Automation), a free, local-first desktop AI assistant with zero cloud APIs or external API keys. Combines an Electron + React + TypeScript + Vite desktop shell with a Python FastAPI agent service bound strictly to local loopback (127.0.0.1), running Ollama models locally alongside offline speech recognition (`faster-whisper`), local neural TTS (`Piper`), and WAL-mode SQLite conversation persistence.',
      challenge:
        'Cloud-based AI assistants introduce subscription costs, latency, and serious privacy risks when handling voice transcripts, local coding context, or desktop automation tasks.',
      solution:
        'Built a strictly offline-capable multi-service desktop architecture: an Electron/React UI shell communicating over loopback with a FastAPI agent orchestrating local Ollama (`qwen3.5:4b`), CTranslate2 Whisper STT, ONNX Piper TTS, and explicit runtime model verification with zero silent cloud calls.',
      stack: [
        'TypeScript',
        'React.js',
        'Electron',
        'Vite',
        'Python',
        'FastAPI',
        'Ollama',
        'SQLite',
      ],
      keyFeatures: [
        'Natural offline voice loop combining `faster-whisper` STT and local `Piper TTS` audio synthesis.',
        'Animated desktop assistant avatar paired with real-time conversation transcript and status indicators.',
        'Local Ollama LLM inference (`qwen3.5:4b`) with zero API keys and strict `127.0.0.1` loopback binding.',
        'WAL-mode SQLite persistent conversation memory with verified offline model setup scripts.',
        'Designed for web research, coding assistance, and permission-controlled desktop automation.',
      ],
      highlights: [
        'Eliminated external cloud dependencies with 100% on-device LLM reasoning and speech pipelines.',
        'Bridged Electron/React/TypeScript frontend seamlessly with a Python FastAPI agent backend.',
        'Added explicit CLI round-trip voice verification (`setup_voice --verify`) for reliable offline setup.',
      ],
      metric: '100% Local & Offline AI',
      image: '/projects/aura.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/AURA',
        statusNote: 'Open-Source Local-First AI Assistant (Electron + FastAPI + Ollama).',
        isProprietary: false,
      },
    },
    {
      id: 'student-performance-prediction',
      name: 'Student Performance Prediction System',
      shortName: 'Student ML Predictor',
      category: 'AI / ML',
      categoryLabel: 'AI / ML & Analytics',
      featured: true,
      year: '2026',
      summary:
        'An end-to-end machine learning system and Streamlit analytics dashboard predicting final student grades (0–20) and Pass/Fail risk using study habits, academic history, and support factors.',
      description:
        'Built a reproducible, leakage-free machine learning pipeline and interactive Streamlit web dashboard analyzing 395 secondary school student records. Benchmarks linear baselines against Random Forest ensembles across both regression (final grade G3) and binary classification (Pass/Fail) tasks, providing transparent metrics, side-by-side confusion matrices, and real-time individual risk predictions with probability confidence.',
      challenge:
        'Educators often lack early warning tools before final exams, and naive ML models frequently suffer from target leakage by including mid-term grades (G1, G2) that mask true behavioral predictors.',
      solution:
        'Constructed clean Scikit-learn `Pipeline` and `ColumnTransformer` preprocessing workflows strictly excluding G1/G2 leakage features. Evaluated Linear/Logistic Regression against 100-tree Random Forest ensembles using holdout RMSE, MAE, R², and F1 scores, deployed inside an intuitive Streamlit dashboard backed by Pytest validation.',
      stack: [
        'Python',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'Streamlit',
        'Pytest',
      ],
      keyFeatures: [
        'Executive analytics dashboard tracking 395 students, 10.42 avg grade, and 67.09% pass rate KPIs.',
        'Leakage-free dual modeling pipeline predicting both continuous grade (0–20) and Pass/Fail status.',
        'Automated model benchmarking comparing Linear/Logistic Regression vs. Random Forest ensembles.',
        'Side-by-side holdout confusion matrices, schema inspection, missing-value audits, and factor scatter plots.',
        'Real-time student prediction form with strict range validation, confidence probability, and ethical disclaimer.',
      ],
      highlights: [
        'Prevented data leakage by strictly excluding collinear mid-term grade features (G1, G2).',
        'Automated optimal model selection using lowest RMSE for regression and highest F1 score for classification.',
        'Covered core data preprocessing and inference logic with automated Pytest verification.',
      ],
      metric: '395-Record Dual ML Pipeline',
      image: '/projects/student-performance-prediction.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/student-performance-prediction',
        statusNote: 'Open-Source ML System & Interactive Streamlit Dashboard on GitHub.',
        isProprietary: false,
      },
    },
    {
      id: 'algoquiz',
      name: 'AlgoQuiz — Gamified Algorithm & Real-Time Coding Battle Arena',
      shortName: 'AlgoQuiz',
      category: 'Full-Stack',
      categoryLabel: 'Full-Stack & Real-Time Web',
      featured: true,
      year: '2026',
      summary:
        'A real-time competitive algorithm learning and 1v1 battle platform featuring live WebSocket match duels, time complexity profiling, and global ELO leaderboards.',
      description:
        'Engineered an interactive full-stack competitive coding platform that gamifies data structures and algorithm learning. Built with Django 5 and Django REST framework for backend business logic, and Django Channels with Daphne ASGI WebSockets to power real-time 1v1 coding duels, live matchmaking, interactive code test runners, time complexity analysis, and global ELO rating systems.',
      challenge:
        'Traditional coding platforms lack real-time peer engagement and live feedback loops, resulting in low learner retention and difficulty understanding algorithm runtime behavior under competitive constraints.',
      solution:
        'Architected a full-duplex WebSocket matchmaking system using Django Channels and ASGI event loops. Integrated dynamic challenge categories across Graph, DP, Trees, and Sorting with live opponent sync (<50ms latency), real-time round state machines, and automated ELO rating updates.',
      stack: [
        'Python',
        'Django',
        'Django Channels',
        'WebSockets',
        'REST APIs',
        'PostgreSQL',
        'SQLite',
        'JavaScript',
      ],
      keyFeatures: [
        'Live 1v1 Battle Arena with bidirectional WebSocket state synchronization.',
        'Comprehensive algorithmic challenge catalog (Graph, DP, Greedy, Trees, Sorting).',
        'Real-time interactive code editor, test case runner, and complexity analyzer.',
        'Dynamic global and weekly leaderboards with ELO rating and streak rewards.',
        'Interactive performance analytics dashboard with topic mastery radar charts.',
      ],
      highlights: [
        'Engineered bi-directional WebSockets achieving sub-50ms sync latency for live 1v1 head-to-head matches.',
        'Designed modular Django REST endpoints handling auth, challenge submissions, and real-time leaderboards.',
        'Implemented automated ELO matchmaking and round state machines with asynchronous timeout fallbacks.',
      ],
      metric: '<50ms Live Battle Sync Latency',
      image: '/projects/algoquiz.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/AlgoQuest',
        statusNote: 'Full-Stack Platform (ASGI WebSocket Consumer Architecture & REST APIs).',
        isProprietary: false,
      },
    },
    {
      id: 'digital-gatepass',
      name: 'Digital Gatepass Application',
      shortName: 'Digital Gatepass',
      category: 'Full-Stack',
      categoryLabel: 'Full-Stack & Mobile',
      featured: true,
      year: '2025–2026',
      summary:
        'A production digital entry and exit management platform with role-based administrative monitoring and real-time pass generation built at NBK Software Solutions.',
      description:
        'Engineered an end-to-end digital gatepass platform replacing physical paper visitor logs. Built with a Flutter cross-platform mobile frontend and Java Spring Boot REST backend connected to a MySQL relational database with JWT role-based security.',
      challenge:
        'Physical paper gatepasses at facilities caused severe reception congestion during peak hours, frequent record discrepancies, and zero real-time visibility into who was on premises.',
      solution:
        'Developed a responsive Flutter client with instant digital pass issuance, coupled with Spring Boot REST micro-services, indexed MySQL storage, and an admin dashboard with role-based access control.',
      stack: ['Flutter', 'Dart', 'Java', 'Spring Boot', 'MySQL', 'JWT', 'REST APIs'],
      keyFeatures: [
        'Instant digital pass generation with unique verification identifiers.',
        'Real-time administrative monitoring dashboard for active visitors.',
        'Role-based access control (RBAC) ensuring data protection across tiers.',
        'Sub-200ms average REST API latency under concurrent check-in loads.',
      ],
      highlights: [
        'Digitized paper-based entry workflows for more than 100 daily visitors and employees.',
        'Cut gate check-in processing duration by approximately 60%.',
        'Delivered 10+ secure RESTful API endpoints with sub-200ms average response time.',
      ],
      metric: '~60% Check-In Time Reduction',
      image: '/projects/digital-gatepass.jpg',
      links: {
        statusNote:
          'Enterprise Production System (Built at NBK Software Solutions — Code proprietary, architecture available upon request).',
        isProprietary: true,
      },
    },
    {
      id: 'ai-content-generator',
      name: 'AI Content Generator Platform',
      shortName: 'AI Content Generator',
      category: 'Full-Stack',
      categoryLabel: 'Full-Stack & GenAI',
      featured: true,
      year: '2026',
      summary:
        'A JWT-secured full-stack content studio built with Spring Boot and React / Material UI featuring configurable prompts, tone and length controls, markdown preview, history, and usage statistics.',
      description:
        'Developed a full-stack web application enabling authenticated users to compose, generate, review, save, copy, and download structured content. The backend pairs Spring Boot, Spring Security JWT filters, and paginated Spring Data JPA endpoints with an extensible `AIContentService` prompt builder, while the React + Material UI frontend delivers protected routes, dashboards, history tracking, and live markdown rendering.',
      challenge:
        'Teams generating recurring marketing, technical, or blog drafts need structured prompt controls, reusable history, and authenticated ownership rather than ad-hoc one-off text boxes.',
      solution:
        'Implemented a modular full-stack architecture featuring stateless JWT authentication, `ContentController` paginated CRUD APIs, a configurable prompt-templating service layer ready for pluggable OpenAI models, and a responsive Material UI workspace with markdown preview, clipboard copy, and statistics.',
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'React.js',
        'Material UI',
        'JWT',
        'REST APIs',
      ],
      keyFeatures: [
        'Stateless JWT auth workflow with Register, Login, AuthContext, and protected `PrivateRoute` navigation.',
        'Configurable content composer supporting custom prompts, content type, tone, and length controls.',
        'Live React Markdown preview with one-click copy, download, save, and regenerate actions.',
        'Paginated content history management, full CRUD lifecycle, profile view, and usage statistics.',
        'Extensible `AIContentService` system-prompt architecture decoupled from external provider SDKs.',
      ],
      highlights: [
        'Structured Spring Security JWT filter chain isolating user profiles and generated content records.',
        'Delivered paginated Spring Data JPA endpoints with CORS, validation, and modular service layering.',
        'Built cohesive React + MUI dashboard, composer, history, and analytics views with toast feedback.',
      ],
      metric: 'JWT-Secured GenAI Studio',
      image: '/projects/ai-content-generator.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/ai-content-generator',
        statusNote: 'Full-Stack Spring Boot + React Repository (Configurable OpenAI provider adapter).',
        isProprietary: false,
      },
    },
    {
      id: 'food-ordering-system',
      name: 'Food Ordering Management System',
      shortName: 'Food Ordering System',
      category: 'Java Systems',
      categoryLabel: 'Java & Persistence',
      year: '2026',
      summary:
        'A transactional Java 25 console application built with Jakarta Persistence API (JPA), Hibernate ORM 6.6, Maven, and MySQL 8 featuring entity relationships, persistent carts, order tracking, and JPQL reporting.',
      description:
        'Engineered a clean, layered persistence system modeling real-world food ordering workflows without relying on Spring Boot magic. Demonstrates manual Jakarta Persistence API (JPA) configuration with Hibernate ORM 6.6 and MySQL 8, covering customer and restaurant management, menu catalogs, persistent database carts, transactional checkout, order status lifecycle transitions, and analytical JPQL queries verified with JUnit 5.',
      challenge:
        'Building reliable relational data workflows without high-level frameworks requires careful management of entity lifecycles, transaction boundaries, schema relationships, and environment-safe credential loading.',
      solution:
        'Architected a Maven-managed Java 25 project with normalized MySQL 8 schemas, Hibernate ORM 6.6 entity mappings, atomic transactional checkout from persistent carts into orders, clean JPQL reporting queries, and `.env`-driven credential isolation with automated PowerShell launch scripts.',
      stack: ['Java', 'Hibernate', 'Maven', 'MySQL', 'JUnit'],
      keyFeatures: [
        'Complete customer, restaurant, and menu CRUD workflows mapped via Jakarta Persistence 3.1.',
        'Persistent shopping cart stored directly in MySQL across sessions.',
        'Transactional checkout flow enforcing atomic order creation and cart clearing.',
        'Order lifecycle status transition tracking and database-driven JPQL reporting.',
        'Automated local `.env` credential management and JUnit Jupiter 5.11 test suite.',
      ],
      highlights: [
        'Modeled multi-entity relational graphs cleanly using pure Hibernate ORM 6.6 and Jakarta JPA.',
        'Enforced strict secret hygiene via git-ignored `.env` loading rather than hardcoded DB credentials.',
        'Verified core persistence and ordering workflows using JUnit Jupiter 5.11 tests.',
      ],
      metric: 'Transactional JPA & JPQL',
      image: '/projects/food-ordering-system.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/-Food-Ordering-System',
        statusNote: 'Open-Source Java 25 + Hibernate ORM + MySQL Project on GitHub.',
        isProprietary: false,
      },
    },
    {
      id: 'core-java-quizmaster',
      name: 'QuizMaster — Core Java Timed Quiz Application',
      shortName: 'QuizMaster',
      category: 'Java Systems',
      categoryLabel: 'Core Java & Concurrency',
      year: '2026',
      summary:
        'An interactive, multi-category, timed quiz console application built with Core Java 21 and Maven featuring countdown concurrency, automatic scoring, answer explanations, top-10 leaderboard, and persistent JSON history.',
      description:
        'Designed a comprehensive standalone Java 21 application showcasing foundational computer science and software engineering mastery. Implements OOP architecture, multithreaded countdown timers, Java Collections and Streams API, robust exception handling, persistent local JSON file storage for quiz attempts and leaderboards, and an administrative question management module—validated with 58 passing automated tests.',
      challenge:
        'Console applications frequently break on invalid input, lose user history on exit, or lack responsive timing mechanics during live assessments.',
      solution:
        'Applied clean layered OOP architecture with dedicated concurrency utilities for timed questions, defensive exception handling, Streams-powered analytics (score, accuracy, percentage, speed), persistent JSON serialization, and thorough automated unit testing.',
      stack: ['Java', 'Maven', 'JUnit'],
      keyFeatures: [
        'Categorized, difficulty-tiered MCQ engine with real-time multithreaded countdown timers.',
        'Automatic grading with detailed answer explanations, accuracy percentage, and speed metrics.',
        'Persistent Top-10 leaderboard rankings and full historical attempt storage in local JSON.',
        'Administrative question management module supporting dynamic bank updates.',
        'Strong showcase of Core Java OOP, Collections, Streams API, File I/O, and Concurrency.',
      ],
      highlights: [
        'Achieved 58/58 passing automated tests validating scoring, persistence, and edge cases.',
        'Engineered responsive countdown timers using Java concurrency primitives.',
        'Built zero-database portable JSON persistence for leaderboard rankings and quiz history.',
      ],
      metric: '58/58 Automated Tests Passed',
      image: '/projects/core-java-quizmaster.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/core-java-quizmaster',
        statusNote: 'Open-Source Core Java 21 + Maven Application (58 passing tests).',
        isProprietary: false,
      },
    },
    {
      id: 'preschool-management',
      name: 'Pre-School Management System',
      shortName: 'Pre-School Portal',
      category: 'Web',
      categoryLabel: 'Web Application',
      year: '2025',
      summary:
        'A full-stack web portal for student enrollment, teacher records, parent contacts, attendance, fee tracking, announcements, and daily class scheduling.',
      description:
        'Full-featured administrative portal designed to streamline early childhood education management. Features modular React components, custom responsive Tailwind layouts, and Node.js/Express REST APIs backed by MongoDB.',
      challenge:
        'Pre-school administrative staff relied on scattered spreadsheets for child enrollments, parent contacts, tuition fee tracking, and teacher class schedules, leading to duplicate records.',
      solution:
        'Designed a centralized single-page dashboard in React with modular form components, intuitive tabular summaries, and robust backend CRUD endpoints connected to MongoDB collections.',
      stack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
      keyFeatures: [
        'Student enrollment, teacher profiles, and parent emergency contact management.',
        'Fee status tracking with pending balance alerts and date filters.',
        'Daily class assignment scheduling, attendance logs, announcements, and events.',
        'Responsive dashboard optimized for desktop and tablet screens.',
      ],
      highlights: [
        'Engineered 15+ custom reusable React components with clean state management.',
        'Provided comprehensive CRUD capabilities via Node.js/Express endpoints.',
        'Structured flexible MongoDB document models for student academic records.',
      ],
      metric: '15+ Reusable Components',
      image: '/projects/preschool-management.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/pre-school-management-system',
        demo: 'https://pre-school-management-system.vercel.app',
        statusNote: 'Live Deployment on Vercel & Full Source Code on GitHub.',
        isProprietary: false,
      },
    },
    {
      id: 'attendance-tracking',
      name: 'Online Attendance Tracking System',
      shortName: 'Attendance Tracker',
      category: 'Web',
      categoryLabel: 'Web Application',
      year: '2025',
      summary:
        'A Django-based attendance system that helps teachers record and review student attendance in real time with automated percentage summaries.',
      description:
        'Web application providing instructors an intuitive interface to record daily student presence, automatically calculate cumulative attendance percentages, and generate administrative summary reports.',
      challenge:
        'Manual roll-call registers required extensive tallying at month-end to determine attendance shortages, leading to reporting delays and potential grading errors.',
      solution:
        'Created a Django web application utilizing SQLite and Django ORM models with automated percentage calculations, instant warning flags for low attendance, and downloadable reports.',
      stack: ['Python', 'Django', 'SQLite', 'Bootstrap', 'HTML5'],
      keyFeatures: [
        'Fast one-click roll-call interface for classroom instructors.',
        'Automated attendance percentage calculator with low-attendance warnings.',
        'Administrative dashboard with date range filters and class filtering.',
        'Exportable summary reports for faculty and department heads.',
      ],
      highlights: [
        'Engineered Django ORM data models to compute automated attendance percentages.',
        'Tracked records for 200+ students across multiple class batches.',
        'Mobile-friendly responsive UI for quick in-classroom attendance entry.',
      ],
      metric: '200+ Active Students Tracked',
      image: '/projects/attendance-tracking.jpg',
      links: {
        github: 'https://github.com/solatpatil-08/Online-Attendance-Tracker',
        demo: 'https://online-attendance-tracker-theta.vercel.app',
        statusNote: 'Live Deployment on Vercel & Source Code on GitHub.',
        isProprietary: false,
      },
    },
  ] as ProjectDetail[],
  services: [
    'Full-stack web application development (React, Next.js, Java, Spring Boot, Django)',
    'Cloud deployment, Docker containerization, Nginx reverse proxies & CI/CD observability',
    'Local-first AI tools, LLM integrations & Scikit-learn predictive analytics dashboards',
    'RESTful API architecture, JWT security, and real-time WebSockets integration',
    'Cross-platform mobile apps (Flutter) & relational/document database design',
  ],
  faqs: [
    {
      id: 'technologies',
      keywords: [
        'what technologies does pratap use',
        'technology',
        'technologies',
        'tech',
        'stack',
        'skills',
        'react',
        'next',
        'java',
        'spring',
        'flutter',
        'typescript',
        'python',
        'django',
        'websockets',
        'channels',
        'docker',
        'aws',
        'nginx',
        'grafana',
        'prometheus',
        'hibernate',
        'jpa',
        'ollama',
        'scikit',
        'electron',
        'fastapi',
      ],
      answer:
        'Pratap builds across the full modern stack:\n• **Languages:** Java (21/25), Python, TypeScript, JavaScript, Dart\n• **Web & Desktop:** React.js, Next.js, Tailwind CSS, Material UI, Electron, Vite\n• **Backend & Data:** Spring Boot, Hibernate/JPA, FastAPI, Django Channels, WebSockets, PostgreSQL, MySQL, MongoDB, SQLite\n• **AI / ML:** Scikit-learn, Pandas, NumPy, Streamlit, Ollama, faster-whisper, Piper TTS\n• **Cloud & DevOps:** Docker, AWS (EC2/ECR/SSM), Nginx, GitHub Actions, Prometheus, Grafana, Flyway, JWT',
    },
    {
      id: 'projects',
      keywords: [
        'show me relevant projects',
        'project',
        'projects',
        'portfolio projects',
        'recent projects',
        'built',
        'build',
        'showcase',
        'what has pratap built',
      ],
      answer:
        'Pratap has **10 portfolio projects** across 5 domains:\n• **Cloud & DevOps:** CloudDeploy (Spring Boot 4, Docker, AWS, Nginx, Prometheus/Grafana)\n• **AI / ML:** AURA (Local-First AI Desktop Assistant) & Student Performance Prediction (Scikit-learn, Streamlit)\n• **Full-Stack & Mobile:** AlgoQuiz (WebSockets), Digital Gatepass (NBK production app), AI Content Generator (Spring Boot + React + JWT)\n• **Java Systems:** Food Ordering System (JPA/Hibernate/MySQL) & QuizMaster (Core Java 21, 58/58 tests)\n• **Web Apps:** Pre-School Management System & Online Attendance Tracker (live on Vercel)',
    },
    {
      id: 'cloud-deploy',
      keywords: [
        'cloud-deploy',
        'clouddeploy',
        'cloud deploy',
        'aws',
        'docker',
        'nginx',
        'prometheus',
        'grafana',
        'flyway',
        'ci/cd',
        'cicd',
        'devops',
        'ec2',
        'ecr',
        'ssm',
        'deployment pipeline',
      ],
      answer:
        '**CloudDeploy** is Pratap’s AWS-based containerized CI/CD platform. It packages a Java 21 / Spring Boot 4 REST API with PostgreSQL 16 and Flyway migrations inside a hardened non-root multi-stage Docker image, places an **Nginx 1.27** rate-limited reverse proxy in front (`5 req/s` auth, `20 req/s` API), monitors health with **Prometheus & Grafana**, and targets zero-SSH AWS EC2/ECR deployments via Systems Manager.',
    },
    {
      id: 'aura',
      keywords: [
        'aura',
        'desktop assistant',
        'local-first',
        'local ai',
        'ollama',
        'whisper',
        'piper',
        'voice assistant',
        'electron',
        'fastapi',
      ],
      answer:
        '**AURA** (Autonomous Utility, Reasoning and Automation) is Pratap’s free, **100% local-first AI desktop assistant** built with **Electron, React, TypeScript, Vite, and Python FastAPI**. It runs local **Ollama** (`qwen3.5:4b`) inference, on-device speech-to-text (`faster-whisper`), local neural TTS (`Piper`), and WAL-mode SQLite memory with zero cloud API keys.',
    },
    {
      id: 'student-performance-prediction',
      keywords: [
        'student performance',
        'student-performance',
        'prediction',
        'machine learning',
        'ml',
        'scikit',
        'streamlit',
        'random forest',
        'regression',
        'classification',
        'pandas',
      ],
      answer:
        '**Student Performance Prediction System** is a leakage-free **Python / Scikit-learn / Streamlit** ML dashboard analyzing **395 student records** (`10.42` avg grade, `67.09%` pass rate). It excludes collinear mid-term grades (`G1`, `G2`), benchmarks Linear/Logistic Regression against Random Forest ensembles (lowest RMSE & highest F1), and provides real-time grade and Pass/Fail risk predictions.',
    },
    {
      id: 'ai-content-generator',
      keywords: [
        'ai content generator',
        'ai-content-generator',
        'content generator',
        'content studio',
        'material ui',
        'mui',
        'markdown',
        'genai',
      ],
      answer:
        '**AI Content Generator Platform** is a JWT-secured full-stack app pairing **Spring Boot + Spring Security** with a **React + Material UI** frontend. It offers configurable prompt/tone/length controls, an extensible `AIContentService` prompt builder, live Markdown preview, one-click copy/download, paginated content history, and usage statistics.',
    },
    {
      id: 'food-ordering-system',
      keywords: [
        'food ordering',
        'food-ordering',
        'food system',
        'hibernate',
        'jakarta',
        'jpa',
        'jpql',
        'orm',
      ],
      answer:
        '**Food Ordering Management System** is a **Java 25 + Jakarta Persistence API (JPA) + Hibernate ORM 6.6 + MySQL 8** project managed with Maven. It models customers, restaurants, menus, persistent carts, atomic transactional checkout, order status transitions, and JPQL reports with `.env` credential isolation and JUnit 5 tests.',
    },
    {
      id: 'core-java-quizmaster',
      keywords: [
        'quizmaster',
        'quiz master',
        'core-java-quizmaster',
        'core java',
        'java quiz',
        'maven',
        'leaderboard',
        'timed quiz',
      ],
      answer:
        '**QuizMaster** is a **Core Java 21 + Maven** timed console quiz application demonstrating OOP, multithreaded countdown timers, Collections/Streams API, exception handling, and local JSON persistence for attempt history and a Top-10 leaderboard. It ships with **58/58 passing automated tests**.',
    },
    {
      id: 'algoquiz',
      keywords: [
        'algoquiz',
        'algo quiz',
        'algoquest',
        'algo quest',
        'algorithm quiz',
        'algorithm',
        'coding battle',
        'battle',
      ],
      answer:
        '**AlgoQuiz** is a full-stack gamified algorithm learning and 1v1 battle arena built with **Django 5, Django Channels, WebSockets, and PostgreSQL**. It delivers live matchmaking, dual-player code execution, `<50ms` sync latency, complexity profiling, and global ELO leaderboards.',
    },
    {
      id: 'gatepass',
      keywords: ['gatepass', 'gate pass', 'digital gatepass', 'digital pass'],
      answer:
        '**Digital Gatepass Application** is a production platform built at **NBK Software Solutions** using **Flutter, Spring Boot, and MySQL**. It digitized paper logs for `100+` daily visitors, reduced check-in processing time by **~60%**, and delivered `10+` secure REST APIs with `<200ms` latency.',
    },
    {
      id: 'preschool-management',
      keywords: ['preschool', 'pre-school', 'pre school', 'school management'],
      answer:
        '**Pre-School Management System** is a MERN stack portal (**React, Node.js, Express, MongoDB, Tailwind CSS**) for enrollments, teachers, parents, fees, attendance, and schedules—featuring `15+` reusable React components and a live Vercel deployment.',
    },
    {
      id: 'attendance-tracking',
      keywords: ['attendance', 'attendance tracker', 'roll call', 'roll-call'],
      answer:
        '**Online Attendance Tracking System** is a **Python / Django / SQLite** web app built to replace manual registers for `200+` students, with one-click roll call, automatic percentage calculations, shortage alerts, and exportable reports.',
    },
    {
      id: 'experience',
      keywords: ['experience', 'nbk', 'job', 'worked', 'career', 'background', 'role'],
      answer:
        'Pratap worked as a **Software Developer Engineer (SDE)** at **NBK Software Solutions** in Pune (`Oct 2025 – Mar 2026`, 6 months). He built the production Flutter + Spring Boot Digital Gatepass platform (`~60%` faster check-ins), designed `10+` REST APIs, and implemented JWT/RBAC admin dashboards.',
    },
    {
      id: 'availability',
      keywords: [
        'is pratap available for work',
        'available for work',
        'available to work',
        'available',
        'availability',
        'hire',
        'hiring',
        'open to work',
        'opportunity',
        'freelance',
        'joining',
      ],
      answer:
        'Yes! Pratap is actively available for **Software Engineer, Java Developer, and Full-Stack Developer** roles in **Pune, India** or **remote**. Reach him at `solatpratap@gmail.com` or `+91-9022961780`.',
    },
    {
      id: 'contact',
      keywords: [
        'how can i get in touch',
        'get in touch',
        'in touch',
        'touch',
        'contact',
        'email',
        'phone',
        'reach',
        'linkedin',
        'github',
        'talk',
        'message',
        'whatsapp',
      ],
      answer:
        'You can connect with Pratap directly:\n• **Email:** `solatpratap@gmail.com`\n• **Phone / WhatsApp:** `+91-9022961780`\n• **LinkedIn:** `linkedin.com/in/pratap-solat`\n• **GitHub:** `github.com/solatpatil-08`',
    },
    {
      id: 'services',
      keywords: ['service', 'services', 'help', 'offer', 'capability', 'capabilities'],
      answer:
        'Pratap builds full-stack web apps (React, Next.js, Spring Boot, Django), containerized cloud CI/CD pipelines (Docker, AWS, Nginx, Grafana), local AI & ML apps (Ollama, Scikit-learn, Streamlit), REST/WebSocket APIs, and Flutter mobile apps.',
    },
    {
      id: 'location',
      keywords: ['location', 'based', 'timezone', 'time zone', 'pune', 'india', 'city'],
      answer:
        'Pratap is based in **Pune, Maharashtra, India** (`IST / UTC+5:30`). He is open to on-site roles in Pune, hybrid positions, and remote teams worldwide.',
    },
    {
      id: 'resume',
      keywords: ['resume', 'cv', 'download', 'pdf', 'education', 'degree', 'cgpa', 'certification'],
      answer:
        'Pratap holds a **Bachelor of Computer Science (BCS)** (`7.8 / 10` CGPA, Class of 2025) from Dr. Babasaheb Ambedkar Marathwada University, plus 5 certifications including Full Stack Java with Angular, IBM Enterprise Design Thinking, and NASSCOM & Meta LLM for Young Developers. View or print his full CV on `/resume`.',
    },
  ],
  fallbackAnswer:
    'I can help you explore Pratap’s **10 projects** (CloudDeploy, AURA, Student ML Predictor, AlgoQuiz, Digital Gatepass, and more), technical stack, NBK experience, availability, or contact details. Pick a topic below or ask a specific question!',
} as const

type PortfolioFaq = (typeof portfolioData.faqs)[number]

/**
 * Helper to find the single best matching project for a user query.
 */
export function matchProjectFromQuery(question: string): ProjectDetail | null {
  const q = question.toLowerCase()
  const aliases: Record<string, string[]> = {
    'cloud-deploy': ['clouddeploy', 'cloud-deploy', 'cloud deploy', 'ec2', 'ecr', 'ssm', 'prometheus', 'grafana', 'flyway', 'nginx'],
    aura: ['aura', 'ollama', 'faster-whisper', 'piper tts', 'desktop assistant', 'local-first ai'],
    'student-performance-prediction': ['student performance', 'student-performance', 'student ml', 'scikit-learn', 'streamlit', 'random forest', 'g3'],
    'ai-content-generator': ['ai content', 'content generator', 'content studio', 'material ui', 'aicontentservice'],
    'food-ordering-system': ['food ordering', 'food-ordering', 'hibernate', 'jpa', 'jpql', 'food system'],
    'core-java-quizmaster': ['quizmaster', 'quiz master', 'core java quiz', '58/58', 'core-java-quizmaster'],
    algoquiz: ['algoquiz', 'algo quiz', 'algoquest', 'algo quest', '1v1', 'elo'],
    'digital-gatepass': ['gatepass', 'gate pass', 'digital pass'],
    'preschool-management': ['preschool', 'pre-school', 'pre school'],
    'attendance-tracking': ['attendance'],
  }

  for (const project of portfolioData.projects) {
    const terms = aliases[project.id] || []
    if (
      q.includes(project.id) ||
      q.includes(project.shortName.toLowerCase()) ||
      terms.some((term) => q.includes(term))
    ) {
      return project
    }
  }
  return null
}

/**
 * Builds contextual links and smart follow-up prompts grounded in the matched topic.
 */
export function buildInteractiveExtras(
  question: string,
  faqId?: string | null,
): Omit<ChatStructuredResponse, 'reply'> {
  const matchedProject = matchProjectFromQuery(question)

  if (matchedProject) {
    const links: ChatLinkAction[] = [
      { label: 'View Deep Dive', href: `/projects#${matchedProject.id}` },
    ]
    if (matchedProject.links.github) {
      links.push({ label: 'GitHub Repo', href: matchedProject.links.github, external: true })
    }
    if (matchedProject.links.demo) {
      links.push({ label: 'Live Demo', href: matchedProject.links.demo, external: true })
    }

    const otherProjects = portfolioData.projects
      .filter((p) => p.id !== matchedProject.id && p.featured)
      .slice(0, 2)
      .map((p) => `Tell me about ${p.shortName}`)

    return {
      projectCard: {
        id: matchedProject.id,
        name: matchedProject.name,
        categoryLabel: matchedProject.categoryLabel,
        metric: matchedProject.metric,
        image: matchedProject.image,
        stack: matchedProject.stack.slice(0, 5),
        github: matchedProject.links.github,
        demo: matchedProject.links.demo,
      },
      relatedLinks: links,
      suggestedPrompts: [...otherProjects, 'Is Pratap available for work?'],
    }
  }

  switch (faqId) {
    case 'technologies':
      return {
        relatedLinks: [
          { label: 'Explore Projects', href: '/projects' },
          { label: 'View Resume', href: '/resume' },
        ],
        suggestedPrompts: [
          'Tell me about CloudDeploy',
          'Tell me about AURA',
          'Show NBK work experience',
        ],
      }
    case 'projects':
      return {
        relatedLinks: [
          { label: 'Browse All 10 Projects', href: '/projects' },
          { label: 'GitHub Profile', href: portfolioData.contact.github, external: true },
        ],
        suggestedPrompts: [
          'Tell me about CloudDeploy',
          'Tell me about AURA',
          'Tell me about Student ML Predictor',
        ],
      }
    case 'availability':
    case 'contact':
      return {
        relatedLinks: [
          { label: 'Contact Page', href: '/contact' },
          { label: 'Email Pratap', href: `mailto:${portfolioData.contact.email}`, external: true },
          { label: 'LinkedIn', href: portfolioData.contact.linkedin, external: true },
        ],
        suggestedPrompts: ['View resume & education', 'Show me relevant projects', 'Where is Pratap based?'],
      }
    case 'resume':
      return {
        relatedLinks: [
          { label: 'Open Resume', href: '/resume' },
          { label: 'Contact Pratap', href: '/contact' },
        ],
        suggestedPrompts: ['Show NBK work experience', 'What technologies does Pratap use?', 'Is Pratap available for work?'],
      }
    case 'experience':
      return {
        relatedLinks: [
          { label: 'Digital Gatepass Case Study', href: '/projects#digital-gatepass' },
          { label: 'Full Resume', href: '/resume' },
        ],
        suggestedPrompts: [
          'Tell me about CloudDeploy',
          'Is Pratap available for work?',
          'How can I get in touch?',
        ],
      }
    default:
      return {
        relatedLinks: [
          { label: 'All Projects', href: '/projects' },
          { label: 'Contact', href: '/contact' },
        ],
        suggestedPrompts: [
          'Tell me about CloudDeploy',
          'Tell me about AURA',
          'What technologies does Pratap use?',
          'Is Pratap available for work?',
        ],
      }
  }
}

/**
 * A concise, data-derived context block for the server-side OpenAI request.
 * It deliberately contains no facts outside portfolioData.
 */
export function getPortfolioChatContext(): string {
  const { availability, contact, experience, profile, projects, services, capabilities, education, certifications } =
    portfolioData

  const skillSummary = capabilities
    .map((cap) => `${cap.category}: ${cap.skills.join(', ')}`)
    .join('\n')

  const projectSummary = projects
    .map(
      (project) =>
        `- ${project.name} (${project.categoryLabel}): ${project.summary} Stack: ${project.stack.join(', ')}. Metric: ${project.metric}. Highlights: ${project.highlights.join(' ')}${project.links.github ? ` Repo: ${project.links.github}` : ''}${project.links.demo ? ` Live: ${project.links.demo}` : ''}`,
    )
    .join('\n')

  const experienceSummary = experience
    .map(
      (role) =>
        `- ${role.role} at ${role.company}, ${role.location} (${role.period}). ${role.highlights.join(' ')}`,
    )
    .join('\n')

  const certSummary = certifications.map((c) => `${c.title} (${c.provider})`).join('; ')

  return [
    `Name: ${profile.name}`,
    `Role: ${profile.role}`,
    `Summary: ${profile.summary}`,
    `Education: ${education.degree}, ${education.institution}, ${education.location} (${education.year}, CGPA ${education.cgpa})`,
    `Certifications: ${certSummary}`,
    `Availability: ${availability.status} ${availability.details}`,
    `Location & Timezone: ${contact.location}; ${contact.timezone}`,
    `Contact: Email ${contact.email}; Phone ${contact.phone}; GitHub ${contact.github}; LinkedIn ${contact.linkedin}`,
    `Services: ${services.join(', ')}`,
    `Technical Capabilities:\n${skillSummary}`,
    `Experience:\n${experienceSummary}`,
    `All ${projects.length} Portfolio Projects:\n${projectSummary}`,
  ].join('\n\n')
}

/**
 * Provides a deterministic, accurate response + interactive metadata when no API key is
 * available or the hosted model cannot answer.
 */
export function getPortfolioFallbackPayload(question: string): ChatStructuredResponse {
  const normalizedQuestion = question.toLowerCase().replace(/\s+/g, ' ').trim()

  const bestMatch = portfolioData.faqs.reduce<{ faq: PortfolioFaq | null; score: number }>(
    (best, faq) => {
      const score = faq.keywords.reduce((total, keyword) => {
        if (normalizedQuestion.includes(keyword)) {
          return total + (keyword.includes(' ') ? 15 : keyword.length)
        }
        return total
      }, 0)

      return score > best.score ? { faq, score } : best
    },
    { faq: null, score: 0 },
  )

  const reply = bestMatch.faq ? bestMatch.faq.answer : portfolioData.fallbackAnswer
  const extras = buildInteractiveExtras(question, bestMatch.faq?.id)

  return {
    reply,
    ...extras,
  }
}

export function getPortfolioFallbackResponse(question: string): string {
  return getPortfolioFallbackPayload(question).reply
}
