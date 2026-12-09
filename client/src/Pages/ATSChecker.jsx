import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../configs/api";
import "./ATSChecker.css";

function ATSChecker() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescriptionFile, setJobDescriptionFile] = useState(null);
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCheck = async (event) => {
    event.preventDefault();

    if (!resumeFile || !jobDescriptionFile) {
      setErrorMessage("Please select both a resume and a job description.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("jobDescription", jobDescriptionFile);

    setLoading(true);
    setErrorMessage("");
    setResult(null);

    try {
      const response = await api.post("/api/ats/check", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Could not analyze these files. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const matchClass = result?.matchStatus === "Strong Match"
    ? "ats-match--strong"
    : result?.matchStatus === "Moderate Match"
      ? "ats-match--moderate"
      : "ats-match--weak";

  return (
    <>
      <Navbar />

      <main className="ats-page">
        <div className="ats-container">
          <button
            className="ats-back-button"
            onClick={() => navigate("/app")}
            type="button"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to Dashboard
          </button>

          <header className="ats-header">
            <h1>ATS Resume Checker</h1>
            <p>
              Get an AI-powered ATS score and evidence-based feedback tailored
              to the job description.
            </p>
          </header>

          <form className="ats-upload-card" onSubmit={handleCheck}>
            <div className="ats-upload-field">
              <label htmlFor="ats-resume">Upload Resume (PDF)</label>
              <input
                id="ats-resume"
                type="file"
                accept=".pdf,application/pdf"
                onChange={(event) => setResumeFile(event.target.files?.[0] || null)}
              />
            </div>

            <div className="ats-upload-field">
              <label htmlFor="ats-job-description">
                Upload Job Description (PDF or TXT)
              </label>
              <input
                id="ats-job-description"
                type="file"
                accept=".pdf,.txt,application/pdf,text/plain"
                onChange={(event) =>
                  setJobDescriptionFile(event.target.files?.[0] || null)
                }
              />
            </div>

            {errorMessage && (
              <p className="ats-error" role="alert">
                {errorMessage}
              </p>
            )}

            <button className="ats-submit-button" disabled={loading} type="submit">
              {loading ? "AI is analyzing..." : "Analyze with AI"}
            </button>
          </form>

          {result && (
            <section className="ats-results" aria-live="polite">
              <div className="ats-score-card">
                <p className="ats-card-label">AI ATS Score</p>
                <p className="ats-score">{result.score}<span>/100</span></p>
              </div>

              <div className="ats-result-card">
                <h2>Resume Match Verdict</h2>
                <p className={`ats-match ${matchClass}`}>{result.matchStatus}</p>
                <p>{result.fitExplanation}</p>
              </div>

              <div className="ats-feedback-grid">
                <div className="ats-result-card ats-result-card--strengths">
                  <h2>Strengths</h2>
                  <p>{result.strengths}</p>
                </div>
                <div className="ats-result-card ats-result-card--weaknesses">
                  <h2>Areas to Improve</h2>
                  <p>{result.weaknesses}</p>
                </div>
              </div>

              <div className="ats-result-card ats-result-card--suggestions">
                <h2>Suggestions</h2>
                <p>{result.suggestions}</p>
              </div>

              {result.missingKeywords?.length > 0 && (
                <div className="ats-result-card">
                  <h2>Missing Keywords</h2>
                  <ul className="ats-tag-list">
                    {result.missingKeywords.map((keyword, index) => (
                      <li className="ats-tag ats-tag--orange" key={`${keyword}-${index}`}>
                        {keyword}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.recommendedSkills?.length > 0 && (
                <div className="ats-result-card">
                  <h2>Recommended Skills</h2>
                  <ul className="ats-tag-list">
                    {result.recommendedSkills.map((skill, index) => (
                      <li className="ats-tag ats-tag--purple" key={`${skill}-${index}`}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.recommendedProjects?.length > 0 && (
                <div className="ats-result-card">
                  <h2>Recommended Projects</h2>
                  <ul className="ats-project-list">
                    {result.recommendedProjects.map((project, index) => (
                      <li key={`${project}-${index}`}>{project}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </>
  );
}

export default ATSChecker;
