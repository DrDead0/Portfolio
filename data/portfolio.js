import { assets } from "@/assets/assets";

export const profile = {
  name: "Ashish Chaurasiya",
  shortName: "Ashish",
  handle: "DrDead0",
  role: "Backend Engineer — Systems Engineer",
  location: "Gorakhpur, Uttar Pradesh, India",
  email: "ashish.chaursiaa@gmail.com",
  domain: "heyashish.me",
  resumeUrl: "/Resume.pdf",
  profileImage: assets.user_image,
  web3formsKey: "997656e2-4a90-43e4-be9b-27ca7ad17f8b",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Vellore Institute of Technology (VIT)",
    years: "2022 – 2026",
    cgpa: "7.8",
  },
  experience: [
    {
      company: "SUJU Digital",
      role: "Backend & DevOps Engineer",
      period: "Jul 2026 – Present",
      summary:
        "Designing system architecture, writing scalable REST & gRPC APIs, building data pipelines, and managing databases, caching, and queues. Owning CI/CD pipelines, Docker & Kubernetes orchestration, cloud infra, VPC networking, load balancing, and production observability.",
    },
    {
      company: "OSINTERS HUB (OPC) PVT LTD",
      role: "Software Engineer Intern",
      period: "Apr 2026 – Jun 2026",
      summary:
        "Engineered Node.js microservices cutting query latency by 15% across 10,000+ daily queries, automated AWS/K8s CI/CD, and added Prometheus/Grafana monitoring.",
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/DrDead0" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ashish0x/" },
    { label: "Twitter / X", href: "https://x.com/I_Am_Mr_Ashu" },
    { label: "Instagram", href: "https://www.instagram.com/a.shiss.h" },
  ],
};

export const heroWords = ["backends", "APIs", "systems", "cloud infra"];

/**
 * External Open Source Contributions & Proposed PRs only
 * (excludes SUJU Digital and ZeroAxiis).
 */
export const openSourceRepos = [
  {
    id: "docksight",
    repo: "Open-Source-Kigali / docksight",
    org: "Open-Source-Kigali",
    lang: "Go · Docker · NestJS",
    role: "Contributor",
    status: "Merged",
    summary:
      "Open-source container management and observability platform with Go host agents, WebSockets, and Server-Sent Events.",
    prs: [
      {
        number: "#181",
        title: "push container state changes via docker events",
        state: "Merged",
        url: "https://github.com/Open-Source-Kigali/docksight/pull/181",
      },
      {
        number: "#153",
        title: "feat(server): add admin endpoint to delete 7-day inactive hosts",
        state: "Merged",
        url: "https://github.com/Open-Source-Kigali/docksight/pull/153",
      },
    ],
    highlights: [
      "Supported live host metrics, container lifecycle operations, and real-time log streaming over WebSockets/SSE.",
      "Contributed runtime inspection for container ports, mounts, networks, and environment variables.",
    ],
    href: "https://github.com/Open-Source-Kigali/docksight",
  },
  {
    id: "neon-js",
    repo: "neondatabase / neon-js",
    org: "Neon",
    lang: "TypeScript · Auth · PWA",
    role: "Proposed PR",
    status: "Proposed",
    summary:
      "Official JavaScript/TypeScript client SDK for Neon Auth and Neon Data API across browser and PWA runtimes.",
    prs: [
      {
        number: "#225",
        title: "fix(auth): fallback to localStorage for session token in PWAs",
        state: "Proposed",
        url: "https://github.com/neondatabase/neon-js/pull/225",
      },
    ],
    highlights: [
      "Proposed a session-token persistence fallback to localStorage for Progressive Web Apps when the default storage path is unavailable.",
      "Preserves seamless authentication state across isolated standalone PWA sessions.",
    ],
    href: "https://github.com/neondatabase/neon-js/pull/225",
  },
  {
    id: "openship",
    repo: "oblien / openship",
    org: "Oblien",
    lang: "TypeScript · SSE · Git",
    role: "Contributor",
    status: "Merged",
    summary:
      "Self-hosted deployment platform automating repository builds, git checkouts, and developer workflows.",
    prs: [
      {
        number: "#897",
        title: "feat(webmail): auto-refresh inbox via SSE",
        state: "Merged",
        url: "https://github.com/oblien/openship/pull/897",
      },
      {
        number: "#874",
        title: "fixed fetch git submodules during build checkouts",
        state: "Merged",
        url: "https://github.com/oblien/openship/pull/874",
      },
    ],
    highlights: [
      "Implemented Server-Sent Events live inbox updates removing manual polling refreshes.",
      "Fixed recursive submodule fetching during automated deployment checkout pipelines.",
    ],
    href: "https://github.com/oblien/openship",
  },
];

export const completedProjects = [
  {
    id: "halomail",
    title: "HaloMail",
    subtitle: "Meeting Scheduling & Contact Form APIs",
    description:
      "Six modular Go microservices with ConnectRPC/gRPC, Protocol Buffers, a typed TypeScript SDK, Google Calendar/Meet OAuth2 bookings, Redis rate limiting, signed webhooks, and OpenTelemetry tracing.",
    highlights: [
      "6 Go microservices + ConnectRPC / Protobuf",
      "Typed TypeScript SDK & Google Calendar/Meet OAuth2",
      "Signed webhooks, audit logs, Docker Compose & OpenTelemetry",
    ],
    stack: ["Go", "gRPC", "PostgreSQL", "Redis", "Docker", "OpenTelemetry"],
    liveUrl: "https://halomail.zeroaxiis.tech",
    githubUrl: "https://github.com/zeroaxiis/halomail",
  },
  {
    id: "unigo",
    title: "Unigo Delivery",
    subtitle: "Multi-Tenant Campus Food Delivery Platform",
    description:
      "Fault-tolerant Node.js & MongoDB platform serving 1,000+ concurrent sessions with Google OAuth2, RBAC, idempotent Razorpay webhook checkout, and 40% faster vendor aggregation dashboards.",
    highlights: [
      "Stateless JWT, Google OAuth2 & RBAC for 1,000+ sessions",
      "Webhook-driven Razorpay checkout with idempotent transitions",
      "MongoDB aggregation & indexing cutting dashboard latency 40%",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Razorpay", "JWT"],
    liveUrl: "https://www.unigo.in/",
    githubUrl: "https://github.com/DrDead0/Unigo_Delivery",
  },
  {
    id: "bookcli",
    title: "Book CLI",
    subtitle: "Cross-Platform C++23 Master Shell",
    description:
      "Zero-dependency C++23 CLI workspace manager using an O(1) std::unordered_map router (<2ms dispatch), recursive <filesystem> indexer across 10,000+ files, and crash-safe std::error_code build tasks.",
    highlights: [
      "O(1) std::unordered_map command router (<2ms dispatch)",
      "Recursive C++ <filesystem> indexer across 10,000+ files",
      "std::error_code task runner & native CMake / Bash / PowerShell installers",
    ],
    stack: ["C++23", "CMake", "STL", "Filesystem API"],
    githubUrl: "https://github.com/DrDead0/Book_CLI",
  },
  {
    id: "harbor",
    title: "Harbor",
    subtitle: "C++23 & Qt Desktop Developer Workspace",
    description:
      "Unified desktop workspace built with C++23, Qt, CMake, and SQLite that brings local project discovery, task & team management, Git repository inspection, and Build/Test/Run execution into one place.",
    highlights: [
      "Local project discovery for CMakeLists.txt, package.json, go.mod, Cargo.toml & pyproject.toml",
      "Git integration (branches, status, changed files, recent commits) & Build/Test/Run process tracking",
      "Tasks, teams, activity logs, centralized search, and local SQLite persistence",
    ],
    stack: ["C++23", "Qt", "CMake", "SQLite", "Git"],
    githubUrl: "https://github.com/DrDead0/Harbour",
  },
];

export const stackTools = [
  { name: "Go", icon: assets.go_svg },
  { name: "C++", icon: assets.cpp_svg },
  { name: "C", icon: assets.c_svg },
  { name: "Node.js", icon: assets.nodejs_svg },
  { name: "Gin", icon: assets.gin_svg },
  { name: "Express", icon: assets.express_svg },
  { name: "TypeScript", icon: assets.ts_svg },
  { name: "Next.js", icon: assets.nextjs_svg },
  { name: "Python", icon: assets.py_svg },
  { name: "PostgreSQL", icon: assets.postgres_svg },
  { name: "Redis", icon: assets.redis_svg },
  { name: "MongoDB", icon: assets.mongodb_svg },
  { name: "RabbitMQ", icon: assets.rabbitmq_svg },
  { name: "Docker", icon: assets.docker_svg },
  { name: "Kubernetes", icon: assets.kubernetes_svg },
  { name: "Nginx", icon: assets.nginx_svg },
  { name: "Prometheus", icon: assets.prometheus_svg },
  { name: "Grafana", icon: assets.grafana_svg },
  { name: "AWS", icon: assets.aws_svg },
  { name: "GCP", icon: assets.gcp_svg },
  { name: "Linux", icon: assets.linux_svg },
  { name: "CMake", icon: assets.cmake_svg },
  { name: "Git", icon: assets.git_svg },
];
