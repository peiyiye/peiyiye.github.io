export const profile = {
  name: "Pelly Ye",
  title: "Backend & ML Engineer",
  tagline:
    "Building production RAG platforms and scalable backends — from enterprise knowledge retrieval to high-concurrency distributed systems.",
  location: "Los Angeles, CA",
  phone: "+1 323-916-7930",
  email: "peiyiye1205@gmail.com",
  linkedin: "https://www.linkedin.com/in/peiyi-ye/",
  github: "https://github.com/peiyiye",
  resume: "resume.pdf",
  about:
    "MS student in Electrical and Computer Engineering at USC, with a software engineering foundation from Dalian University of Technology. I build enterprise knowledge retrieval systems with LangChain and FastAPI, and scalable backends with Spring Boot, Redis, and RabbitMQ — focused on RAG, semantic caching, and high-concurrency API design.",
  contactHeading: "Let's Connect!",
  contactText:
    "I'm always excited to chat about where solid backend engineering meets production-grade ML—especially RAG pipelines, retrieval systems, and APIs that scale. Whether you're building in this space, looking to hire, or just want to talk shop, I'd love to connect!",
};

export const education = [
  {
    school: "University of Southern California (USC)",
    degree: "Master of Science in Electrical and Computer Engineering",
    period: "Aug 2024 – May 2026",
  },
  {
    school: "Dalian University of Technology",
    degree: "Bachelor of Engineering in Software Engineering",
    period: "Sep 2020 – Jun 2024",
  },
];

export const experience = [
  {
    company: "Stealth Startup",
    role: "Machine Learning Engineer Intern",
    subtitle: "Enterprise Knowledge Retrieval Platform",
    location: "US · Remote",
    period: "Feb 2026 – May 2026",
    highlights: [
      "Built a production-oriented RAG knowledge retrieval platform with citation-grounded Q&A across 3K+ enterprise documents and 100+ concurrent queries.",
      "Developed scalable document ingestion, retrieval, and LLM orchestration workflows using LangChain, FastAPI, FAISS, Cohere embeddings, Redis, and OCR pipelines.",
      "Implemented hybrid memory-aware context retrieval with Redis-backed session storage, conversation summarization, and keyword-based history filtering, reducing long-session response latency by 35%.",
      "Implemented semantic caching, dynamic top-k retrieval, and context-pruning strategies, reducing token consumption by 42% and improving inference throughput in high-volume LLM workflows.",
    ],
  },
  {
    company: "Neusoft",
    role: "Software Engineer Intern",
    subtitle: "Enterprise Management Platform (Java, Spring Boot, MySQL)",
    location: "Dalian, China",
    period: "Jul 2023 – Sep 2023",
    highlights: [
      "Built a scalable enterprise training management platform supporting 10K+ enrollment records and high-concurrency course registration for students, instructors, and administrators.",
      "Developed backend services with Spring Boot, MySQL, Redis, RabbitMQ, and RESTful APIs, implementing RBAC authorization and normalized relational schemas for complex many-to-many relationships.",
      "Implemented Redis caching and distributed locking to prevent duplicate registrations and maintain consistency under 200+ concurrent registration requests.",
      "Built asynchronous payment and enrollment pipelines with RabbitMQ, reducing request blocking by 40% and improving transaction throughput during peak enrollment.",
      "Containerized services with Docker and improved observability through centralized logging and exception handling for deployment reliability and debugging efficiency.",
    ],
  },
];

export const projects = [
  {
    name: "Distributed Network System",
    tech: "C++, TCP/UDP",
    period: "Oct 2025 – Dec 2025",
    highlights: [
      "Designed and implemented a distributed multi-node system using TCP/UDP under a client-server architecture for efficient inter-process data exchange.",
      "Built a centralized coordination service with request routing and load balancing, handling 1K+ requests/min.",
      "Designed custom application-layer protocols with structured message serialization and parsing, reducing message overhead by ~25%.",
      "Improved fault tolerance via retry mechanisms and logging, increasing successful delivery rate from ~92% to 98%.",
      "Conducted performance testing and optimization to reduce P90 end-to-end latency by ~35% and improve overall system throughput.",
    ],
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
