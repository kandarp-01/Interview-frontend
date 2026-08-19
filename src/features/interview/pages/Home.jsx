import React, { useEffect, useRef, useState } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";


const Home = () => {
  const {handleLogout} = useAuth();
  const { loading, generateReport, reports, getReports } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const resumeInputRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    getReports();
  }, []);

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });
    navigate(`/interview/${data._id}`);
  };

  if(loading)
    return (
  <main className="loading-screen">
    <h1>Loading your Interview Plan</h1>
  </main>
  )
  return (
    <main className="home">
      <div className="page-wrap">
        <div className="page-toolbar">
          <div />
          <button
            type="button"
            className="button primary-button logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        <header className="page-header">
          <h1>
            Create Your Custom <span>Interview Plan</span>
          </h1>
          <p>
            Let our AI analyze the job requirements and your unique profile to
            build a winning strategy.
          </p>
        </header>

        <section className="interview-input-group">
          <div className="left panel-block">
            <div className="panel-header">
              <div className="title-wrap">
                <span className="header-icon">◫</span>
                <h2>Target Job Description</h2>
              </div>
              <span className="required-tag">Required</span>
            </div>

            <textarea
              onChange={(e) => {
                setJobDescription(e.target.value);
              }}
              name="jobDescription"
              id="jobDescription"
              value={jobDescription}
              placeholder="Paste the full job description here..."
            ></textarea>
          </div>

          <div className="right panel-block">
            <div className="panel-header">
              <div className="title-wrap">
                <span className="header-icon">◌</span>
                <h2>Your Profile</h2>
              </div>
            </div>

            <div className="profile-section">
              <div className="label-row">
                <span>Upload Resume</span>
                <span className="best-results">Best results</span>
              </div>

              <label className="file-label" htmlFor="resume">
                <span className="upload-icon">⇪</span>
                <span>Click to upload or drag &amp; drop</span>
              </label>
              <input
                ref={resumeInputRef}
                hidden
                type="file"
                id="resume"
                name="resume"
                accept=".pdf"
              />
            </div>

            <div className="profile-section self-box">
              <div className="label-row">
                <span>Quick Self-Description</span>
              </div>
              <textarea
                onChange={(e) => {
                  setSelfDescription(e.target.value);
                }}
                name="selfDescription"
                value={selfDescription}
                id="selfDescription"
                placeholder="Briefly describe your experience, strengths, and key achievements..."
              ></textarea>
            </div>

            <div className="info-row">
              <span className="info-badge">i</span>
              Either a resume or a self description is required to generate a
              personalized plan.
            </div>

            <button
              onClick={() => {
                handleGenerateReport();
              }}
              type="button"
              className="button primary-button generate-btn"
            >
              Generate My Interview Strategy
            </button>
          </div>
        </section>

        {reports.length > 0 && (
          <section className="recent-reports">
            <div className="panel-header">
              <div className="title-wrap">
                <span className="header-icon">▣</span>
                <h2>Recent Reports</h2>
              </div>
            </div>

            <div className="report-list">
              {reports.map((report) => (
                <button
                  key={report._id}
                  type="button"
                  className="recent-report-card"
                  onClick={() => navigate(`/interview/${report._id}`)}
                >
                  <div className="report-card-top">
                    <span className="report-type">Interview</span>
                    <strong>{report.title || "Interview Report"}</strong>
                  </div>

                  <div className="report-card-bottom">
                    <span>{report.matchScore ?? 0}% match</span>
                    <small>
                      {new Date(report.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  );
};

export default Home;
