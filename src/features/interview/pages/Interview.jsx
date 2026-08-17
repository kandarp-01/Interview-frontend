import React, { useState } from "react";
import "../style/interview.scss";

const interviewData = {
  interviewReport: {
    matchScore: 55,
    technicalQuestions: [
      {
        question:
          "Since you have worked extensively with FastAPI, how would you approach porting an existing API structure to Node.js and Express.js?",
        intention:
          "Evaluate the candidate's ability to transition from Python-based backends to the requested Node.js/Express ecosystem.",
        answer:
          "The candidate should discuss the shift from synchronous-blocking patterns or Python's async/await to the Node.js event-driven, non-blocking I/O model. Key aspects include understanding middleware architecture in Express, using 'npm' as a package manager, and managing asynchronous flows using Promises or async/await.",
      },
      {
        question:
          "In your 'Interactive SQL Playground' project, you used REST APIs. How would you implement a secure JWT-based authentication flow for this application?",
        intention:
          "Assess understanding of authentication mechanisms required by the JD.",
        answer:
          "The candidate should explain the process: user logs in, server verifies credentials and signs a JWT, server sends the token to the client, the client stores it and sends it in the Authorization header for protected routes, and the server verifies the signature to authorize access.",
      },
      {
        question:
          "Given your experience with MongoDB and MySQL, how do you decide between a relational and a non-relational database for a new feature?",
        intention:
          "Test database design knowledge and schema optimization.",
        answer:
          "The candidate should mention SQL (MySQL/SQLite) for structured data with complex relationships/ACID compliance, and MongoDB for flexible, schema-less data or high-scale document storage. They should also touch on normalization in SQL vs. denormalization patterns in NoSQL.",
      },
      {
        question:
          "Explain how you would handle an asynchronous task, such as a long-running database query, without blocking the main event loop in a Node.js environment.",
        intention:
          "Evaluate understanding of Node.js's single-threaded event loop and asynchronous programming.",
        answer:
          "The candidate should explain that Node.js uses an event loop and callback queues. They should discuss using Promises or 'async/await' to offload I/O tasks, allowing the event loop to continue processing other requests while waiting for the database response.",
      },
      {
        question:
          "You mentioned experience with Python automation and scripting. How would you containerize a simple web application using Docker?",
        intention:
          "Assess the 'Basic knowledge of Docker' requirement.",
        answer:
          "The candidate should describe creating a 'Dockerfile' to define the environment (base image, dependencies, environment variables), building the image, and running it as a container. They should mention mapping ports and separating the application logic from the environment configuration.",
      },
    ],
    behaviouralQuestions: [
      {
        question:
          "You automated NSE stock reports at Infosys, reducing manual effort by 40%. Describe a challenge you faced during this automation and how you resolved it.",
        intention:
          "Assess technical problem-solving and persistence.",
        answer:
          "Looking for the candidate to describe a specific technical hurdle (e.g., dynamic page loading, CAPTCHAs, or timing issues), the steps they took to debug it, and the final logic implemented to ensure reliable execution.",
      },
      {
        question:
          "In your internship at Innodata, you processed 300,000+ data points. How did you maintain high consistency and quality over such a large volume?",
        intention:
          "Assess attention to detail and ability to work with large datasets.",
        answer:
          "The candidate should explain the use of standard operating procedures, validation checks, peer reviews, or automated scripts they used to minimize human error and ensure consistency.",
      },
      {
        question:
          "Tell me about a time you had to work with a technology you weren't initially familiar with. How did you learn it?",
        intention:
          "Evaluate learning agility and adaptability.",
        answer:
          "The ideal response involves proactive documentation reading, building a small proof-of-concept project, leveraging community resources, and demonstrating structured learning rather than just reading tutorials.",
      },
      {
        question:
          "Describe a scenario where you received feedback on your code during a review. How did you handle it?",
        intention:
          "Assess collaborative skills and professional maturity.",
        answer:
          "The candidate should show they view code reviews as an opportunity for growth rather than criticism, demonstrating active listening and the ability to refine their work based on team standards.",
      },
    ],
    skillGaps: [
      { skill: "Node.js and Express.js", severity: "high" },
      { skill: "JWT Authentication", severity: "high" },
      { skill: "Docker", severity: "medium" },
      { skill: "CI/CD Pipelines", severity: "low" },
      { skill: "AWS / Cloud Infrastructure", severity: "low" },
    ],
    preparationPlan: [
      {
        day: 1,
        focus: "Node.js Fundamentals",
        tasks: [
          "Study the Node.js event loop and architecture.",
          "Complete a basic tutorial on setting up an HTTP server using the built-in 'http' module.",
        ],
      },
      {
        day: 2,
        focus: "Express.js Framework",
        tasks: [
          "Build a basic REST API using Express.js.",
          "Learn about Express middleware, routing, and error handling.",
        ],
      },
      {
        day: 3,
        focus: "Authentication (JWT)",
        tasks: [
          "Learn how JWTs work (header, payload, signature).",
          "Implement a login/register flow with JWT signing and protected routes in an Express application.",
        ],
      },
      {
        day: 4,
        focus: "Database Integration",
        tasks: [
          "Connect the Express application to MongoDB using Mongoose.",
          "Perform CRUD operations on MongoDB using the backend API.",
        ],
      },
      {
        day: 5,
        focus: "Docker Basics",
        tasks: [
          "Create a Dockerfile for a Node.js application.",
          "Learn how to run the container and map ports.",
        ],
      },
      {
        day: 6,
        focus: "Deployment and CI/CD concepts",
        tasks: [
          "Study basic CI/CD pipeline concepts (GitHub Actions).",
          "Research AWS deployment basics (Elastic Beanstalk or EC2).",
        ],
      },
      {
        day: 7,
        focus: "Review and Full-Stack Integration",
        tasks: [
          "Build a small project connecting a React frontend to an Express backend.",
          "Review asynchronous programming patterns in JS vs Python.",
        ],
      },
    ],
  },
};

const { interviewReport } = interviewData;

const navItems = [
  { id: "technical", label: "Technical questions", items: interviewReport.technicalQuestions },
  { id: "behavioral", label: "Behavioral questions", items: interviewReport.behaviouralQuestions },
  { id: "roadmap", label: "Road Map", items: interviewReport.preparationPlan },
];

const Interview = () => {
  const [activeTab, setActiveTab] = useState("technical");

  const selectedNav = navItems.find((item) => item.id === activeTab) || navItems[0];
  const currentItem = selectedNav.items[0];

  const renderCenterDetail = () => {
    if (activeTab === "roadmap") {
      return (
        <div className="main-content roadmap-content">
          <div className="content-box emphasis-box">
            <h4>Day {currentItem.day}</h4>
            <h3>{currentItem.focus}</h3>
          </div>

          <div className="content-box">
            <h4>Tasks</h4>
            <ul>
              {currentItem.tasks.map((task, index) => (
                <li key={`${task}-${index}`}>{task}</li>
              ))}
            </ul>
          </div>
        </div>
      );
    }

    return (
      <div className="main-content">
        <div className="content-box emphasis-box">
          <h4>{activeTab === "technical" ? "Technical question" : "Behavioral question"}</h4>
          <h3>{currentItem.question}</h3>
        </div>

        <div className="content-box">
          <h4>Focus</h4>
          <p>{currentItem.intention}</p>
        </div>

        <div className="content-box">
          <h4>Answer direction</h4>
          <p>{currentItem.answer}</p>
        </div>
      </div>
    );
  };

  return (
    <main className="interview-page">
      <div className="report-shell">
        <aside className="report-sidebar left-panel">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </aside>

        <section className="report-main">
          <div className="content-card">
            <div className="content-header">
              <div className="meta">
                <span>Match Score</span>
                <strong>{interviewReport.matchScore}%</strong>
              </div>
            </div>

            {renderCenterDetail()}
          </div>
        </section>

        <aside className="report-sidebar right-panel">
          <div className="skill-header">Skill Gaps</div>
          <div className="gap-list">
            {interviewReport.skillGaps.map((item, index) => (
              <span
                key={`${item.skill}-${index}`}
                className={`gap-pill ${item.severity}`}
              >
                {item.skill}
              </span>
            ))}
          </div>

          <div className="plan-box">
            <h4>Preparation plan</h4>
            <p>
              <strong>Day {interviewReport.preparationPlan[0].day}:</strong>{" "}
              {interviewReport.preparationPlan[0].focus}
            </p>
            <ul>
              {interviewReport.preparationPlan[0].tasks.map((task, index) => (
                <li key={`${task}-${index}`}>{task}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Interview;