import React, { useEffect, useMemo, useState } from "react";
import "../style/interview.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate, useParams } from "react-router";

const navItems = [
  {
    id: "technical",
    label: "Technical Questions",
  },
  {
    id: "behavioral",
    label: "Behavioral Questions",
  },
  {
    id: "roadmap",
    label: "Road Map",
  },
];

const Interview = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("technical");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { report, getReportById, getResumePdf, loading } = useInterview();

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    }
  }, [interviewId]);

  const interviewReport = report ?? {
    _id: null,
    technicalQuestions: [],
    behaviouralQuestions: [],
    preparationPlan: [],
    matchScore: 0,
    skillGaps: [],
  };

  /*
   * Get items based on active section
   */
  const selectedItems = useMemo(() => {
    if (activeTab === "technical") {
      return interviewReport.technicalQuestions ?? [];
    }

    if (activeTab === "behavioral") {
      return interviewReport.behaviouralQuestions ?? [];
    }

    return interviewReport.preparationPlan ?? [];
  }, [activeTab, interviewReport]);

  const hasItems = selectedItems.length > 0;

  /*
   * Current selected item
   */
  const currentItem = hasItems ? selectedItems[selectedIndex] : null;

  /*
   * Reset index when changing section
   */
  useEffect(() => {
    setSelectedIndex(0);
  }, [activeTab]);

  /*
   * Progress
   */
  const progress = hasItems
    ? ((selectedIndex + 1) / selectedItems.length) * 100
    : 0;

  const handleResumeDownload = async () => {
    if (!interviewReport?._id) return;
    await getResumePdf(interviewReport._id);
  };

  /*
   * Previous
   */
  const handlePrevious = () => {
    if (!hasItems) return;
    setSelectedIndex((prev) => Math.max(prev - 1, 0));
  };

  /*
   * Next
   */
  const handleNext = () => {
    if (!hasItems) return;
    setSelectedIndex((prev) => Math.min(prev + 1, selectedItems.length - 1));
  };

  /*
   * Main content
   */
  const renderCenterDetail = () => {
    if (!currentItem) {
      return (
        <div className="empty-state">
          <h3>No data available</h3>
          <p>No information is available for this section.</p>
        </div>
      );
    }

    /*
     * Roadmap
     */
    if (activeTab === "roadmap") {
      return (
        <div className="main-content roadmap-content">
          <div className="content-box emphasis-box">
            <div className="content-label">Day {currentItem.day}</div>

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

    /*
     * Technical / Behavioral
     */
    return (
      <div className="main-content">
        <div className="content-box emphasis-box">
          <div className="content-label">
            {activeTab === "technical"
              ? "Technical Question"
              : "Behavioral Question"}
          </div>

          <h3>{currentItem.question}</h3>
        </div>

        <div className="content-box">
          <h4>Focus</h4>
          <p>{currentItem.intention}</p>
        </div>

        <div className="content-box">
          <h4>Answer Direction</h4>
          <p>{currentItem.answer}</p>
        </div>
      </div>
    );
  };

  if (loading && !report) {
    return (
      <main className="loading-screen">
        <h1>Loading your Interview Plan</h1>
      </main>
    );
  }

  return (
    <main className="interview-page">
      <div className="page-toolbar">
        <div />
        <button
          type="button"
          className="button primary-button home-btn"
          onClick={() => navigate("/")}
        >
          Home
        </button>
      </div>

      <div className="report-shell">
        {/* ================= LEFT SIDEBAR ================= */}

        <aside className="report-sidebar left-panel">
          <div className="sidebar-title">
            <h3>Interview Report</h3>
          </div>

          <div className="nav-section">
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

            <button
              type="button"
              className="button primary-button resume-button"
              onClick={handleResumeDownload}
              disabled={!interviewReport?._id || loading}
            >
              Download AI Generated Resume
            </button>
          </div>
        </aside>

        {/* ================= CENTER ================= */}

        <section className="report-main">
          <div className="content-card">
            {/* Header */}

            <div className="content-header">
              <div>
                <p className="eyebrow">
                  {activeTab === "technical"
                    ? "Technical Questions"
                    : activeTab === "behavioral"
                      ? "Behavioral Questions"
                      : "Preparation Road Map"}
                </p>

                <h2>
                  {activeTab === "roadmap"
                    ? currentItem?.focus ?? "Roadmap"
                    : hasItems
                      ? `Question ${selectedIndex + 1}`
                      : "No items available"}
                </h2>
              </div>

              <div className="meta">
                <span>Match Score</span>

                <strong>{interviewReport.matchScore}%</strong>
              </div>
            </div>

            {/* Progress */}

            <div className="overall-progress">
              <div
                className="overall-progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="progress-info">
              <span>
                {hasItems ? `${selectedIndex + 1} / ${selectedItems.length}` : "0 / 0"}
              </span>

              <span>{hasItems ? `${Math.round(progress)}% completed` : "0% completed"}</span>
            </div>

            {/* Content */}

            {renderCenterDetail()}

            {/* Navigation */}

            <div className="navigation-buttons">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={!hasItems || selectedIndex === 0}
                className="previous-btn"
              >
                ← Previous
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!hasItems || selectedIndex === selectedItems.length - 1}
                className="next-btn"
              >
                Next →
              </button>
            </div>
          </div>
        </section>

        {/* ================= RIGHT SIDEBAR ================= */}

        <aside className="report-sidebar right-panel">
          <div className="score-card">
            <div className="score-header">
              <span>Overall Match</span>

              <strong>{interviewReport.matchScore}%</strong>
            </div>

            <div className="score-progress">
              <div
                className="score-progress-fill"
                style={{
                  width: `${interviewReport.matchScore}%`,
                }}
              />
            </div>
          </div>

          {/* ONLY SKILL GAPS */}

          <div className="skill-section">
            <div className="skill-header">Skill Gaps</div>

            <div className="gap-list">
              {interviewReport.skillGaps.map((item, index) => (
                <span
                  key={`${item.skill}-${index}`}
                  className={`gap-pill ${item.severity}`}
                >
                  <span>{item.skill}</span>

                  <small>{item.severity}</small>
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Interview;
