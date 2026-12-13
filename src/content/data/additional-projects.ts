import type { AdditionalProject } from "@/types/portfolio";

export const additionalProjects: AdditionalProject[] = [
  {
    title: "PII Data Vault",
    category: "Hackathon Winner",
    context: "IDfy Bigg Hack Winner",
    description:
      "Internal hackathon-winning architecture designed to isolate, tokenize, and audit access to Personally Identifiable Information (PII) across identity verification services.",
    stack: ["Backend Security", "Tokenization", "Auditability"],
    image: "/projects/pii-data-vault.jpg",
  },
  {
    title: "Matchly",
    category: "Full-Stack App",
    context: "thecaspian007/matchly",
    description:
      "FIFA World Cup 2026 match score predictor with proximity-based scoring, prediction lock windows, custom JWT auth, and daily/weekly/all-time leaderboards.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "JWT"],
    image: "/projects/matchly.jpg",
    githubUrl: "https://github.com/thecaspian007/matchly",
  },
  {
    title: "Payment Gateway",
    category: "Backend & Checkout",
    context: "thecaspian007/payment-gateway",
    description:
      "Razorpay payment gateway in TypeScript featuring DAO and service layers, an explicit payment state machine, idempotency keys, exponential backoff retries, and webhook verification.",
    stack: ["TypeScript", "Node.js", "Express", "React", "Razorpay SDK"],
    image: "/projects/payment-gateway.png",
    githubUrl: "https://github.com/thecaspian007/payment-gateway",
  },
  {
    title: "WebRTC Video Calling App",
    category: "Real-Time Systems",
    context: "thecaspian007/video-calling-app",
    description:
      "Peer-to-peer WebRTC video calling app with Socket.IO signaling, two-participant room enforcement, media mute/camera controls, and live room chat.",
    stack: ["JavaScript", "Node.js", "Express", "Socket.IO", "WebRTC"],
    image: "/projects/video-calling-app.jpg",
    githubUrl: "https://github.com/thecaspian007/video-calling-app",
  },
  {
    title: "Image Processing API",
    category: "Python Backend",
    context: "thecaspian007/python-projects",
    description:
      "Flask REST API for local OpenCV filters (Gaussian, median, bilateral, motion blur, denoising) and AI-assisted colorization, super-resolution, and background removal.",
    stack: ["Python", "Flask", "OpenCV", "REST API"],
    image: "/projects/image-processing.png",
    githubUrl: "https://github.com/thecaspian007/python-projects/tree/main/image_processing",
  },
  {
    title: "Time Series Forecasting API",
    category: "Python & ML",
    context: "thecaspian007/python-projects",
    description:
      "Flask REST API fetching live weather (Open-Meteo) and FX (Frankfurter) series to run ARIMA, ETS, linear regression, moving average, and neural forecasting with RMSE/MAE/MAPE/R2 evaluation.",
    stack: ["Python", "Flask", "NumPy", "Pandas", "ARIMA"],
    image: "/projects/time-series-forecasting.png",
    githubUrl: "https://github.com/thecaspian007/python-projects/tree/main/time_series_forecasting",
  },
  {
    title: "Counter Game (Click Speed Challenge)",
    category: "React Game",
    context: "thecaspian007/react-projects",
    description:
      "Fast-paced React clicking speed game featuring Easy/Medium/Hard difficulty timers, keyboard spacebar input, particle animations, and local high-score persistence.",
    stack: ["React", "JavaScript", "CSS"],
    image: "/projects/counter-game.png",
    githubUrl: "https://github.com/thecaspian007/react-projects/tree/main/counter-game/counter-game",
  },
  {
    title: "Snake Game",
    category: "React Game",
    context: "thecaspian007/react-projects",
    description:
      "Classic Snake game in React with progressive speed scaling, pause/resume controls, self-collision detection, and local high-score tracking.",
    stack: ["React", "JavaScript", "CSS"],
    image: "/projects/snake-game.png",
    githubUrl: "https://github.com/thecaspian007/react-projects/tree/main/snake-game/snake-game",
  },
];
