// Edit this file any time — add, remove, or reorder projects freely.
// "coords" are cosmetic, a fictional star-catalogue id shown on each card.

const GH = "https://github.com/ishita110";

const projects = [
  {
    id: "jobfit-ai",
    coords: "SEC-01 · 03h 12m",
    title: "JobFit AI",
    tagline: "AI-assisted resume-to-role matching",
    description:
      "Matches resumes against job descriptions and surfaces fit, gaps, and suggested edits — built to cut through the guesswork of tailoring an application.",
    stack: ["Python", "AI/ML", "React"],
    link: `${GH}/jobfit-ai`,
    depth: 1,
  },
  {
    id: "multi-agent-swe",
    coords: "SEC-02 · 05h 40m",
    title: "Multi-Agent AI Software Engineer",
    tagline: "LangGraph agents that plan, code, test, and document",
    description:
      "A multi-agent platform that automates the software lifecycle end to end — planning, code generation, testing, and docs — with a React interface for watching agent workflows live, RAG-based retrieval, tool calling, and GitHub integration. Deployed with Docker on AWS.",
    stack: ["LangGraph", "React", "RAG", "Docker", "AWS"],
    link: "#",
    depth: 2,
  },
  {
    id: "enterprise-workflow",
    coords: "SEC-03 · 08h 21m",
    title: "Enterprise Workflow Management Platform",
    tagline: "Cloud-native platform, 8 microservices",
    description:
      "A React + Spring Boot platform secured with JWT/OAuth2 behind an API gateway. Kafka handles async messaging, Redis caches hot paths, and S3 stores files and notifications. Containerized with Docker, orchestrated on Kubernetes, deployed via GitHub Actions.",
    stack: ["React", "Spring Boot", "Kafka", "Redis", "Kubernetes"],
    link: "#",
    depth: 1,
  },
  {
    id: "quiz-app",
    coords: "SEC-04 · 11h 05m",
    title: "SpringBoot Quiz App",
    tagline: "Timed quiz engine with scoring",
    description:
      "A Java/Spring Boot backend for creating quizzes, tracking attempts, and scoring in real time — built to explore clean REST API and service-layer design.",
    stack: ["Java", "Spring Boot", "REST APIs"],
    link: `${GH}/SpringBoot--QuizApp`,
    depth: 2,
  },
  {
    id: "react-redux-app",
    coords: "SEC-05 · 13h 47m",
    title: "React Redux App",
    tagline: "State management patterns, from scratch",
    description:
      "A focused React + Redux build exploring predictable state, middleware, and component architecture without the training wheels of a boilerplate.",
    stack: ["React", "Redux"],
    link: `${GH}/React-Redux-App`,
    depth: 1,
  },
  {
    id: "find-your-purpose",
    coords: "SEC-06 · 16h 02m",
    title: "Find Your Purpose",
    tagline: "A guided self-discovery web app",
    description:
      "An interactive app that walks users through prompts and reflection exercises to help them identify direction and priorities.",
    stack: ["React", "JavaScript"],
    link: `${GH}/find-your-purpose`,
    depth: 2,
  },
  {
    id: "amazon-clone",
    coords: "SEC-07 · 18h 30m",
    title: "Amazon Clone",
    tagline: "Full e-commerce flow, front to back",
    description:
      "A functional clone covering product browsing, cart, and checkout — built to practice real-world e-commerce state and data flow.",
    stack: ["React", "Node.js", "MongoDB"],
    link: `${GH}/amazon_clone`,
    depth: 1,
  },
  {
    id: "expense-tracker",
    coords: "SEC-08 · 20h 55m",
    title: "Expense Tracker",
    tagline: "Income, spend, and category breakdowns",
    description:
      "Tracks income and expenses with category tagging and running totals — a small tool that turned into a good excuse to practice clean CRUD UI.",
    stack: ["React", "JavaScript", "Charts"],
    link: `${GH}/Expense-Tracker`,
    depth: 2,
  },
  {
    id: "skincare-analyzer",
    coords: "SEC-09 · 22h 18m",
    title: "Skincare Analyzer & Recommender",
    tagline: "ML-based product recommendations",
    description:
      "Analyzes skin attributes and concerns to recommend suitable products, built as a recommendation-systems exercise in Python.",
    stack: ["Python", "Machine Learning", "Pandas"],
    link: `${GH}/Skincare-Analyzer-ReccommendationSystem`,
    depth: 1,
  },
  {
    id: "fake-tweet-detection",
    coords: "SEC-10 · 01h 44m",
    title: "Fake Tweet Detection",
    tagline: "NLP classifier, published at IEEE",
    description:
      "A machine learning model that flags likely-fake tweets from text features. Written up and published as \"Fake Tweet Detection Using Machine Learning\" (IEEE, 2021).",
    stack: ["Python", "NLP", "scikit-learn"],
    link: `${GH}/Fake-Tweet-Detection-using-Machine-Learning`,
    depth: 2,
  },
  {
    id: "phase-board",
    coords: "SEC-11 · 04h 09m",
    title: "Phase Board — Task Master",
    tagline: "Kanban-style project tracking",
    description:
      "A phase-based task board for planning and tracking work across stages, from backlog through done.",
    stack: ["React", "Redux"],
    link: `${GH}/Phase-Board-Task-Master`,
    depth: 1,
  },
  {
    id: "feature-rollout-tracker",
    coords: "SEC-12 · 06h 36m",
    title: "Software Feature Rollout Tracker",
    tagline: "Ship status across environments",
    description:
      "Tracks feature flags and rollout status across environments and teams — the kind of internal tool that quietly saves everyone a Slack thread.",
    stack: ["React", "Node.js"],
    link: `${GH}/Software-Feature-Rollout-Tracker`,
    depth: 2,
  },
  {
    id: "pdf-to-csv",
    coords: "SEC-13 · 09h 12m",
    title: "PDF to CSV Converter",
    tagline: "Structured data out of messy PDFs",
    description:
      "A utility that extracts tabular data from PDF documents and exports clean CSVs — built to remove a very specific, very common annoyance.",
    stack: ["Python", "PDF Parsing"],
    link: `${GH}/Pdf-to-Csv-converter`,
    depth: 1,
  },
  {
    id: "email-spam-classifier",
    coords: "SEC-14 · 12h 50m",
    title: "Email Spam Classifier",
    tagline: "Text classification with scikit-learn",
    description:
      "A spam/ham classifier trained on email text features — a compact, complete pass through preprocessing, vectorizing, and evaluating a text model.",
    stack: ["Python", "Machine Learning", "NLP"],
    link: `${GH}/Email-Spam-Classifier`,
    depth: 2,
  },
  {
    id: "call-recorder",
    coords: "SEC-15 · 15h 27m",
    title: "Call Recorder App",
    tagline: "On-device call capture and playback",
    description:
      "An app for recording, organizing, and playing back calls locally, with a focus on a simple, dependable capture flow.",
    stack: ["Java", "Android"],
    link: "#",
    depth: 1,
  },
  {
    id: "hotel-booking",
    coords: "SEC-16 · 17h 58m",
    title: "Hotel Booking App",
    tagline: "Search, availability, and reservations",
    description:
      "An end-to-end booking flow — search by date and location, check live availability, and confirm a reservation — built to explore real-world scheduling logic.",
    stack: ["React", "Node.js", "PostgreSQL"],
    link: "#",
    depth: 2,
  },
  {
    id: "arduino-path-robot",
    coords: "SEC-17 · 20h 14m",
    title: "Arduino Path Detection Robot",
    tagline: "Sensor-guided autonomous navigation",
    description:
      "A robot that reads infrared/ultrasonic sensor input to detect and follow a path in real time, with obstacle handling built into the control loop.",
    stack: ["Arduino", "C++", "Embedded Systems"],
    link: "#",
    depth: 1,
  },
  {
    id: "video-call-app",
    coords: "SEC-18 · 23h 41m",
    title: "Video Call App",
    tagline: "Real-time peer-to-peer video",
    description:
      "A WebRTC-based video calling app covering signaling, peer connections, and the small UX details that make a call feel reliable.",
    stack: ["WebRTC", "React", "Node.js"],
    link: "#",
    depth: 2,
  },
];

export default projects;
