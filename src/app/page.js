"use client";

import { useState } from "react";

export default function Home() {
  const [clientRequirements, setClientRequirements] = useState("");
  const [freelancerSkills, setFreelancerSkills] = useState(
    "AWS VPC, EC2, Terraform, Docker, CI/CD with GitHub Actions, Python Flask, SQL"
  );
  const [tone, setTone] = useState("Professional & Direct");
  const [proposal, setProposal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setProposal("");
    setCopied(false);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientRequirements,
          freelancerSkills,
          tone,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setProposal(data.proposal);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(proposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container">
      <header>
        <h1>Freelance Proposal Builder</h1>
        <p>Generate highly personalized, technical project pitches using Gemini 2.5 Flash</p>
      </header>

      <div className="dashboard-grid">
        {/* Form Panel */}
        <div className="card">
          <form onSubmit={handleGenerate}>
            <div className="form-group">
              <label htmlFor="requirements">Client Job Description / Requirements</label>
              <textarea
                id="requirements"
                rows="6"
                required
                placeholder="Paste the Upwork/freelance job description here..."
                value={clientRequirements}
                onChange={(e) => setClientRequirements(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="skills">My Highlighted Skills</label>
              <textarea
                id="skills"
                rows="4"
                placeholder="List skills you want to highlight for this specific job..."
                value={freelancerSkills}
                onChange={(e) => setFreelancerSkills(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="tone">Tone of Voice</label>
              <select
                id="tone"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                <option value="Professional & Direct">Professional & Direct</option>
                <option value="Technical & Analytical">Technical & Analytical</option>
                <option value="Friendly & Creative">Friendly & Creative</option>
              </select>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Generating Pitch..." : "Generate Proposal"}
            </button>
          </form>
        </div>

        {/* Output Panel */}
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <label style={{ marginBottom: 0 }}>Generated Proposal</label>
            {proposal && (
              <button 
                onClick={handleCopy} 
                style={{ width: "auto", padding: "0.3rem 0.8rem", fontSize: "0.8rem", background: copied ? "#10b981" : "var(--border-color)" }}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            )}
          </div>

          <div style={{ flex: 1 }}>
            {error && (
              <div className="output-box" style={{ color: "#ef4444", borderColor: "#f87171" }}>
                Error: {error}
              </div>
            )}

            {!error && proposal && (
              <div className="output-box">{proposal}</div>
            )}

            {!error && !proposal && (
              <div className="output-box" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p className="placeholder-text">Your generated pitch will appear here...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
