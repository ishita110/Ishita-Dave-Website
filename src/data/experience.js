// Edit this file to update your work history. "radius" controls how far
// out the planet orbits (roughly: more recent = closer to the sun).

const experience = [
  {
    id: "questant",
    company: "Questant Inc.",
    role: "Software Development Engineer",
    dates: "Jun 2023 – Apr 2025",
    summary:
      "Owned full-stack delivery for a multi-department collaboration platform, from RBAC design to production infra.",
    highlights: [
      "Delivered a full-stack platform (React, Node.js, PostgreSQL, AWS EC2) for a 120+ user, 5-department client rollout",
      "Engineered a tree-based RBAC workflow across 8 permission roles, improving operational efficiency by 25%",
      "Led AWS EC2 infrastructure and SSL pipelines, sustaining 99.99% uptime in production",
      "Automated milestone tracking via CI-integrated workflows, cutting manual updates by 40%",
    ],
    radius: 1,
    color: "255,92,138",
  },
  {
    id: "incyree",
    company: "Incyree (Startup)",
    role: "Software Developer Intern",
    dates: "Jun 2022 – Dec 2022",
    summary:
      "Built REST APIs and reusable React UI for a data-driven app used by 500+ users.",
    highlights: [
      "Built REST APIs (Node.js, SQL) and scalable React frontend features",
      "Designed reusable UI components with React Hooks, cutting duplicate code by 40%",
      "Tuned SQL/PL-SQL queries, reducing API latency by 20%+",
      "Implemented CI/CD with GitHub Actions, tripling deployment frequency",
    ],
    radius: 2,
    color: "125,216,255",
  },
  {
    id: "njit-ta",
    company: "New Jersey Institute of Technology",
    role: "Graduate Teaching Assistant",
    dates: "Jan 2023 – May 2023",
    summary:
      "Automated grading for an Operating Systems course, freeing up hours every week for feedback instead of manual checks.",
    highlights: [
      "Built an automated grading pipeline (Python) processing 60+ assignments weekly",
      "Cut grading time by 8 hours/week, enabling faster, more consistent feedback",
    ],
    radius: 3,
    color: "79,232,196",
  },
  {
    id: "blue-eye-soft",
    company: "Blue Eye Soft Corp",
    role: "Full Stack Developer Intern",
    dates: "Aug 2020 – Jan 2021",
    summary:
      "First real production codebase — Java microservices, async messaging, and cloud deployment.",
    highlights: [
      "Built Java (Spring Boot) microservices with optimized PostgreSQL schemas",
      "Integrated Apache Kafka for asynchronous cross-service communication",
      "Deployed to AWS with IAM configuration and CloudWatch monitoring",
    ],
    radius: 4,
    color: "245,243,238",
  },
];

export default experience;
