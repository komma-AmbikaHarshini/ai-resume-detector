import React from "react";

function ResultCard({ data }) {
  return (
    <div className="glass-card mt-4">
      <h5>🔍 AI Analysis Result</h5>

      <p>👤 Name: {data.name}</p>

      <p>⚠ Fraud Score: {data.fraud_score}%</p>
      <div className="progress mb-3">
        <div
          className="progress-bar bg-danger"
          style={{ width: `${data.fraud_score}%` }}
        ></div>
      </div>

      <p>🎯 Skill Match: {data.skill_match}%</p>
      <div className="progress mb-3">
        <div
          className="progress-bar bg-success"
          style={{ width: `${data.skill_match}%` }}
        ></div>
      </div>

      <p>✔ Experience Validity: {data.experience_validity}</p>

      <h6>💡 Extracted Skills:</h6>
      <ul>
        {data.skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default ResultCard;