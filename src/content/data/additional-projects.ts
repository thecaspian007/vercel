import type { AdditionalProject } from "@/types/portfolio";

export const additionalProjects: AdditionalProject[] = [
  {
    title: "PII Data Vault",
    category: "Hackathon Winner",
    context: "IDfy Bigg Hack Winner",
    description:
      "Internal hackathon-winning concept designed to isolate, tokenize, and audit access to Personally Identifiable Information (PII) across verification services. Specific internal architecture and implementation details are withheld pending confirmation.",
    stack: ["Backend Security", "Data Isolation", "Auditability"],
    note: "Hackathon project — exact architectural scope marked for confirmation in CONTENT_REVIEW.md.",
  },
  {
    title: "Twitty (Elixir / Phoenix)",
    category: "Open Source / Practice",
    context: "thecaspian007/elixir-projects",
    description:
      "Phoenix web application built in Elixir exploring BEAM concurrency, Ecto persistence, and Phoenix project structure.",
    stack: ["Elixir", "Phoenix", "Ecto"],
    githubUrl: "https://github.com/thecaspian007/elixir-projects",
    note: "Exploratory / practice repository (not a production system).",
  },
  {
    title: "WebRTC Video Calling App",
    category: "Open Source / Practice",
    context: "thecaspian007/video-calling-app",
    description:
      "Peer-to-peer WebRTC room simulation with Socket.IO signaling, local/remote media stream handling, and a Dialogflow-backed chatbox prototype.",
    stack: ["JavaScript", "WebRTC", "Socket.IO", "HTML/CSS"],
    githubUrl: "https://github.com/thecaspian007/video-calling-app",
    note: "Practice prototype demonstrating WebRTC signaling fundamentals.",
  },
  {
    title: "Payment Gateway Prototype",
    category: "Open Source / Practice",
    context: "thecaspian007/payment-gateway",
    description:
      "Full-stack Razorpay payment checkout prototype in TypeScript featuring a DAO/service-layer backend, explicit payment state machine, idempotency keys, exponential-backoff retries, and webhook verification.",
    stack: ["TypeScript", "Node.js", "Express", "React", "Razorpay SDK"],
    githubUrl: "https://github.com/thecaspian007/payment-gateway",
    note: "Exploratory implementation applying transactional state-machine patterns.",
  },
  {
    title: "Python Image Processing & Time-Series Forecasting",
    category: "Open Source / Practice",
    context: "thecaspian007/python-projects",
    description:
      "Collection of Python experiments organized into image processing and time-series forecasting modules.",
    stack: ["Python"],
    githubUrl: "https://github.com/thecaspian007/python-projects",
    note: "Exploratory repository (not used in production).",
  },
  {
    title: "Java LLD & Retail Web App",
    category: "Open Source / Practice",
    context: "thecaspian007/java-lld-practice & java-projects",
    description:
      "Object-oriented low-level design implementations in Java (LRU Cache, Notification Service, Order Processing, Media Player) alongside a Java retail web application.",
    stack: ["Java", "Design Patterns", "OOP"],
    githubUrl: "https://github.com/thecaspian007/java-lld-practice",
    note: "Practice implementations focused on clean abstractions and concurrency-safe design.",
  },
];

