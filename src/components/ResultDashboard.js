import React from "react";
import { motion } from "framer-motion";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function ResultDashboard({ data }) {
  return (
    <motion.div
      className="glass mt-4"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h4>📊 AI Analysis Dashboard</h4>

      <div className="row mt-4">

        {/* Fraud Score */}
        <div className="col-md-4 text-center">
          <h6>Fraud Score</h6>
          <CircularProgressbar
            value={data.fraud_score}
            text={`${data.fraud_score}%`}
            styles={{
              path: { stroke: "#ff4d4d" },
              text: { fill: "#fff", fontSize: "16px" },
              trail: { stroke: "#333" }
            }}
          />
        </div>

        {/* Skill Match */}
        <div className="col-md-4 text-center">
          <h6>Skill Match</h6>
          <CircularProgressbar
            value={data.skill_match}
            text={`${data.skill_match}%`}
            styles={{
              path: { stroke: "#00ff99" },
              text: { fill: "#fff", fontSize: "16px" },
              trail: { stroke: "#333" }
            }}
          />
        </div>

        {/* Experience */}
        <div className="col-md-4 text-center">
          <h6>Experience Validity</h6>
          <h5>{data.experience_validity}</h5>
        </div>

      </div>

      <hr />

      <h6>💡 Extracted Skills</h6>
      <ul>
        {data.skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </motion.div>
  );
}

export default ResultDashboard;