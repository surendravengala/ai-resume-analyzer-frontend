import { useState } from "react";
import "./App.css";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function App() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    if (!file || !jobDesc) {
      alert("Upload resume & enter job description");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jobDesc);

    const res = await fetch(
  "https://ai-resume-analyzer-backend-87tc.onrender.com/api/analyze/",
  {
    method: "POST",
    body: formData,
  }
);

    const data = await res.json();
    setResult(data.data);
  };

  return (
    <div className="layout">

      {/* Sidebar */}
      <aside className="leftPanel">
        <h2>🧠 AI Resume Analyzer</h2>

        <label>Upload Resume</label>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <label>Job Description</label>
        <textarea
          rows="6"
          placeholder="Paste job description..."
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
        />

        <button onClick={handleSubmit}>Analyze Resume</button>
      </aside>

      {/* Main */}
      <main className="rightPanel">
        {result && (
          <>
            {/* Summary */}
            <div className="grid">
              <div className="card">
                <h4>Match Score</h4>
                <div style={{ width: 90 }}>
                  <CircularProgressbar
                    value={result.match_score}
                    text={`${result.match_score}%`}
                  />
                </div>
                <p>{result.match_level}</p>
              </div>

              <div className="card">
                <h4>Matched Skills</h4>
                <p>{result.matched_skills.length}</p>
              </div>

              <div className="card">
                <h4>Missing Skills</h4>
                <p>{result.missing_skills.length}</p>
              </div>

              <div className="card">
                <h4>Job Skills</h4>
                <p>{result.job_skills.length}</p>
              </div>
            </div>

            {/* Insight */}
            <div className="card">
              <h3>Key Insight</h3>
              <p>
                {result.match_score === 0
                  ? "Your resume does not match this job. Focus on key missing skills."
                  : result.match_score < 50
                  ? "Partial match. Improve missing skills to increase chances."
                  : "Good match. Optimize resume for better impact."}
              </p>
            </div>

            {/* Skills */}
            <div className="card">
              <h3>Skills Analysis</h3>

              <h4>Matched Skills</h4>
              {result.matched_skills.map((s, i) => (
                <span key={i} className="skill green">{s}</span>
              ))}

              <h4>Missing Skills</h4>
              {result.missing_skills.map((s, i) => (
                <span key={i} className="skill red">{s}</span>
              ))}

              <h4>Job Required Skills</h4>
              {result.job_skills.map((s, i) => (
                <span key={i} className="skill">{s}</span>
              ))}
            </div>

            {/* Roles */}
            <div className="card">
              <h3>Recommended Roles</h3>
              {result.recommended_roles.map((r, i) => (
                <div key={i}>
                  <strong>{r.role}</strong> ({r.match_score}%)
                  {r.message && <p>{r.message}</p>}
                </div>
              ))}
            </div>

            {/* Suggestions */}
            <div className="card">
              <h3>Suggestions</h3>
              <ul>
                {result.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            {/* Feedback */}
            <div className="card">
              <h3>Resume Feedback</h3>
              <ul>
                {result.resume_feedback.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            {/* ATS */}
            <div className="card">
              <h3>ATS Optimization</h3>
              <ul>
                {result.ats_tips.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            {/* Resume Analysis */}
            <div className="card">
              <h3>Resume Analysis</h3>

              <p>📞 Phone: {result.resume_analysis.contact_info.phone ? "✔️" : "❌"}</p>
              <p>📧 Email: {result.resume_analysis.contact_info.email ? "✔️" : "❌"}</p>
              <p>🔗 LinkedIn: {result.resume_analysis.contact_info.linkedin ? "✔️" : "❌"}</p>

              <h4>Missing Items</h4>
              <ul>
                {result.resume_analysis.missing_items.map((m, i) => (
                  <li key={i} style={{ color: "red" }}>{m}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;