import React from "react";
import "../style/home.scss";

const Home = () => {
  return (
    <main className="home">
      <div className="page-wrap">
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
              name="jobDescription"
              id="jobDescription"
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
              <input hidden type="file" id="resume" name="resume" accept=".pdf" />
            </div>

            <div className="profile-section self-box">
              <div className="label-row">
                <span>Quick Self-Description</span>
              </div>
              <textarea
                name="selfDescription"
                id="selfDescription"
                placeholder="Briefly describe your experience, strengths, and key achievements..."
              ></textarea>
            </div>

            <div className="info-row">
              <span className="info-badge">i</span>
              Either a resume or a self description is required to generate a
              personalized plan.
            </div>

            <button type="button" className="button primary-button generate-btn">
              Generate My Interview Strategy
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
