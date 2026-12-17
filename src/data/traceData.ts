export interface NavItem {
  label: string;
  href: string;
}

export interface HeroFeature {
  id: string;
  title: string;
  description: string;
  icon: "Cpu" | "ShieldCheck" | "Layers";
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "BrainCircuit"
    | "ShieldAlert"
    | "LockKeyhole"
    | "Workflow"
    | "CloudCog"
    | "Code2"
    | "PackageCheck"
    | "Bot";
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  classification: "Engineering Project";
  description: string;
  extendedDetails: string;
  highlights: string[];
  technologies: string[];
  accentLabel: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "BrainCircuit"
    | "ShieldCheck"
    | "GitBranch"
    | "ServerCog"
    | "Cloud"
    | "Terminal";
}

export interface LifecycleStage {
  step: string;
  title: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

export const HERO_FEATURES: HeroFeature[] = [
  {
    id: "intelligent-systems",
    title: "Intelligent Systems",
    description: "AI-driven technologies and practical innovation.",
    icon: "Cpu",
  },
  {
    id: "secure-by-design",
    title: "Secure by Design",
    description: "Security-focused engineering and responsible technology.",
    icon: "ShieldCheck",
  },
  {
    id: "reliable-engineering",
    title: "Reliable Engineering",
    description: "Scalable infrastructure and dependable software systems.",
    icon: "Layers",
  },
];

export const ABOUT_CONTENT = {
  whoWeAre:
    "TRACEORIZON is an emerging technology initiative focused on engineering intelligent, secure and reliable digital solutions.",
  vision:
    "To build globally relevant technology that makes intelligent systems more accessible, secure and dependable.",
  mission:
    "To transform meaningful ideas into practical technology through innovation, engineering discipline and continuous improvement.",
  values: [
    "Innovation",
    "Engineering Excellence",
    "Security by Design",
    "Transparency",
    "Continuous Learning",
    "Customer-Centred Thinking",
  ],
};

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Designing applied machine learning models and retrieval-augmented systems tailored to real-world operational needs.",
    icon: "BrainCircuit",
  },
  {
    id: "ai-security",
    title: "AI Security",
    description:
      "Evaluating model integrity, data pipelines, and inference boundaries to build trustworthy intelligent systems.",
    icon: "ShieldAlert",
  },
  {
    id: "devsecops",
    title: "DevSecOps",
    description:
      "Embedding automated security checks, policy enforcement, and continuous verification directly into delivery pipelines.",
    icon: "LockKeyhole",
  },
  {
    id: "mlops",
    title: "MLOps",
    description:
      "Structuring reproducible model packaging, versioning, and deployment workflows for dependable AI operations.",
    icon: "Workflow",
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infrastructure Engineering",
    description:
      "Architecting resilient, declarative infrastructure foundations with containerization and infrastructure-as-code.",
    icon: "CloudCog",
  },
  {
    id: "full-stack",
    title: "Full-Stack Development",
    description:
      "Building cohesive web applications, APIs, and user interfaces with strong type safety and clean architecture.",
    icon: "Code2",
  },
  {
    id: "supply-chain",
    title: "Software Supply-Chain Security",
    description:
      "Generating SBOMs, auditing third-party dependencies, and hardening build workflows against upstream risks.",
    icon: "PackageCheck",
  },
  {
    id: "automation",
    title: "Automation & Intelligent Systems",
    description:
      "Connecting services, triggers, and reasoning workflows to reduce manual overhead and improve consistency.",
    icon: "Bot",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "datasecure",
    name: "DataSecure",
    category: "Software Supply-Chain Security",
    classification: "Engineering Project",
    description:
      "A Python-based security tool focused on dependency auditing, vulnerability detection, SBOM generation and secure software development workflows.",
    extendedDetails:
      "DataSecure is engineered to help developers inspect Python project dependencies early in the development lifecycle. By combining CycloneDX Software Bill of Materials (SBOM) generation with automated vulnerability auditing via pip-audit, it integrates cleanly into CI/CD pipelines to surface known supply-chain risks before release.",
    highlights: [
      "Automated dependency tree inspection and vulnerability detection",
      "Standardized CycloneDX SBOM generation for transparency",
      "CI/CD-ready workflow integration for repeatable security gates",
    ],
    technologies: ["Python", "DevSecOps", "CycloneDX", "pip-audit", "CI/CD"],
    accentLabel: "Supply-Chain Security",
  },
  {
    id: "architectiq",
    name: "ArchitectIQ",
    category: "AI-Assisted Infrastructure Architecture",
    classification: "Engineering Project",
    description:
      "An AI-assisted infrastructure simulation platform designed to help explore and evaluate infrastructure architectures.",
    extendedDetails:
      "ArchitectIQ brings together a FastAPI backend and a React interface to model, inspect, and reason about modern cloud and container topologies. It is built to help engineers explore trade-offs across Docker, Kubernetes, and Terraform configurations with AI-assisted guidance.",
    highlights: [
      "Interactive exploration of infrastructure topologies and trade-offs",
      "AI-assisted architectural evaluation and structured feedback",
      "Built around modern container and IaC tooling ecosystems",
    ],
    technologies: [
      "FastAPI",
      "React",
      "Docker",
      "Kubernetes",
      "Terraform",
      "AI",
    ],
    accentLabel: "Infrastructure Simulation",
  },
  {
    id: "agronex-ai",
    name: "AgroNex AI",
    category: "Applied Artificial Intelligence",
    classification: "Engineering Project",
    description:
      "An agricultural AI project combining crop identification, weather alerts, automation and multilingual assistance.",
    extendedDetails:
      "AgroNex AI is an applied AI engineering project designed around practical agricultural workflows. It pairs EfficientNetV2-S vision models exported to ONNX for crop identification with Supabase data services, Retrieval-Augmented Generation (RAG) for multilingual assistance, and n8n workflow automation for timely weather alerts.",
    highlights: [
      "Crop identification powered by EfficientNetV2-S and ONNX runtime",
      "Multilingual agricultural guidance backed by RAG",
      "Automated weather alert workflows orchestrated with n8n",
    ],
    technologies: ["EfficientNetV2-S", "ONNX", "Supabase", "RAG", "n8n"],
    accentLabel: "Applied AI",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-ml-dev",
    title: "AI & ML Development",
    description:
      "Planned capability focused on building practical machine learning and retrieval-augmented applications tailored to domain workflows.",
    icon: "BrainCircuit",
  },
  {
    id: "ai-sec-eng",
    title: "AI Security Engineering",
    description:
      "Planned capability focused on securing AI pipelines, validating model inputs/outputs, and strengthening system resilience.",
    icon: "ShieldCheck",
  },
  {
    id: "devsecops-impl",
    title: "DevSecOps Implementation",
    description:
      "Planned capability focused on integrating automated dependency auditing, SBOM generation, and security gates into CI/CD.",
    icon: "GitBranch",
  },
  {
    id: "mlops-deploy",
    title: "MLOps & AI Deployment",
    description:
      "Planned capability focused on reliable model packaging, inference serving, and structured lifecycle management.",
    icon: "ServerCog",
  },
  {
    id: "cloud-auto",
    title: "Cloud & Infrastructure Automation",
    description:
      "Planned capability focused on containerized deployments, infrastructure-as-code, and scalable cloud foundations.",
    icon: "Cloud",
  },
  {
    id: "software-dev",
    title: "Software Development",
    description:
      "Planned capability focused on full-stack web platforms, APIs, and maintainable software systems.",
    icon: "Terminal",
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the problem and customer requirements.",
  },
  {
    step: "02",
    title: "Research",
    description: "Evaluate technologies, feasibility and architecture.",
  },
  {
    step: "03",
    title: "Design",
    description: "Plan the architecture, security and scalability.",
  },
  {
    step: "04",
    title: "Engineer",
    description: "Build using maintainable engineering practices.",
  },
  {
    step: "05",
    title: "Secure & Validate",
    description: "Test functionality, reliability, performance and security.",
  },
  {
    step: "06",
    title: "Deploy & Evolve",
    description: "Release, monitor and continuously improve.",
  },
];
