export const profile = {
  name: "Anubhav Raj Srivastava",
  email: "srivastavaanubhav764@gmail.com",
  linkedin: "https://www.linkedin.com/in/anubhav-raj-srivastava/",
  github: "https://github.com/delegent",
  resume: "/resumes/ANUBHAVRESUMEARS.pdf",
};

interface Employer {
  company: string;
  type: string;
  roles: { title: string; start?: string; end: string }[];
  summary: string;
}
export const experience: Employer[] = [
  { company: "CollaborationRoom.AI", type: "Full-time", roles: [
    { title: "SDE II", start: "Jan 2024", end: "Present" },
    { title: "SDE I", start: "Jan 2023", end: "Jan 2024" }
  ], summary: "I build real-time media features and asynchronous communication pipelines, from client requirements and UAT through production support. My work includes MongoDB indexing, RabbitMQ failure isolation and Docker and Kubernetes deployments." },
  { company: "BrightCHAMPS", type: "Freelance", roles: [{ title: "Instructor", end: "Present" }], summary: "" },
  { company: "Entri", type: "Freelance · Remote", roles: [{ title: "MERN Stack Instructor", start: "Nov 2022", end: "Mar 2023" }], summary: "" },
  { company: "Geekster", type: "Internship", roles: [{ title: "SDE", start: "Oct 2022", end: "Jan 2023" }], summary: "Built administrative and student-facing tools with Next.js, NestJS, MongoDB and Material UI." },
  { company: "Testbook", type: "Internship", roles: [{ title: "TA — Full Stack Development", start: "Jan 2022", end: "Sep 2022" }], summary: "" },
  { company: "Coder Club, SAITM", type: "Freelance", roles: [{ title: "Executive Head", start: "Nov 2020", end: "Sep 2022" }], summary: "Student leadership role." }
];

export const projects = [
  { slug: "distributed-communications", title: "Distributed Communication Platform", category: "Professional · Anonymized", problem: "Taking a batch of records from validation to document delivery, then reconciling what happened to each one.", stack: "Node.js, PostgreSQL, RabbitMQ, Redis, Playwright, n8n, SendGrid",
    flow: ["Ingestion & validation", "HTML → PDF", "Short links & rules", "Delivery", "Webhook events", "Reconciliation"],
    contribution: "I implemented processing stages, coordinated engineering work and worked with clients through acceptance testing and delivery. The pipeline supported batch ingestion and asynchronous status reporting.",
    tradeoff: "Batching amortizes the cost of dispatch, but makes partial failure harder to explain. A batch can finish rendering while individual deliveries are still pending. Keeping record-level outcomes visible gives reconciliation something more precise than a single batch status.",
    reliability: "A timeout after sending is ambiguous. Before retrying, a worker needs a way to distinguish an unsent record from one already accepted. Duplicate or late webhooks pose the same question on the reporting side. Empty input is a separate edge case because no per-record event will ever arrive.",
    lesson: "Acceptance testing needs to follow a record through reporting. Successful ingestion alone tells the operator very little about delivery." },
  { slug: "realtime-collaboration", title: "Real-Time Collaboration Infrastructure", category: "Professional · Anonymized", problem: "Keeping the right camera, microphone and shared screen attached to each participant as a live room changes.", stack: "WebRTC, Mediasoup, React, TypeScript, Socket.IO, Redux Toolkit, RabbitMQ",
    flow: ["Browser clients", "↔ Signaling service", "↔ SFU / media layer"],
    contribution: "My work covered the Mediasoup producer and consumer lifecycle, priority pinning and dual screen sharing. I connected room events to React and Redux Toolkit state and supported these features in production.",
    tradeoff: "Two screen shares and an active speaker compete for bandwidth and screen space. Audio activity can inform the layout, but a pinned stream expresses an explicit choice. Rendering every activity event also puts avoidable pressure on the client.",
    reliability: "Reconnection separates participant identity from transport lifetime. A participant can return while the old consumer still appears in local state. Useful checks include stopping one of two shares, reconnecting a pinned participant and confirming that stale consumers disappear.",
    lesson: "Treat signaling, media transport and interface state as separate lifecycles. Background RabbitMQ workers sit outside the live media path." },
  { slug: "anubhavgpt", title: "AnubhavGPT", category: "Personal project", problem: "Building an AI engineering assistant whose inputs, streaming responses and failures can be tested independently.", stack: "React, FastAPI, LangGraph, Gemini, PostgreSQL, Pydantic v2",
    flow: ["React client", "FastAPI", "LangGraph validation", "Gemini invocation", "Result → SSE client"],
    contribution: "I built the React client and FastAPI workflow around explicit validation, invocation and result nodes. Pydantic v2 defines the input contract. Async SQLAlchemy handles PostgreSQL persistence, with Alembic tracking schema changes.",
    tradeoff: "Server-sent events let the browser display a response as it arrives. That introduces two completion boundaries. The browser may disconnect while the server is still waiting on the model, so closing a stream and finishing an invocation have different meanings.",
    reliability: "A deterministic fake model makes workflow tests repeatable without provider credentials. Pytest covers the backend, Vitest covers client behavior and Playwright exercises the browser path. Docker Compose brings the services together, and CI runs the checks.",
    lesson: "A predictable model substitute makes validation and streaming regressions easier to isolate from changes in generated text." }
];

export const stack = {
  Backend: "Node.js, TypeScript, Express, NestJS, Python, FastAPI",
  Frontend: "React, Next.js, Redux Toolkit",
  Distributed: "RabbitMQ, Kafka, Redis, event-driven processing",
  "Real-time": "WebRTC, Mediasoup, Socket.IO",
  Data: "PostgreSQL, MongoDB",
  Infrastructure: "Docker, Kubernetes, Helm, cloud platforms",
  "AI & automation": "LangChain, LangGraph, Gemini, n8n, Pydantic",
  "Testing & observability": "Playwright, Pytest, Vitest, GitHub Actions, Kibana, Winston"
};
