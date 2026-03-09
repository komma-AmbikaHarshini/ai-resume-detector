import React, { useState } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import ResultDashboard from "./ResultDashboard";

function UploadBox() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // drag and drop
  const onDrop = (acceptedFiles) => {
    setFile(acceptedFiles[0]);
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  // analyze resume
  const analyze = async () => {
    if (!file) {
      alert("Please upload resume first");
      return;
    }

    try {
      setLoading(true);

      // get user id from login
      const user_id = localStorage.getItem("user_id");

      if (!user_id) {
        alert("Please login again");
        return;
      }

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("user_id", user_id);

      const res = await axios.post("http://localhost:5000/analyze", formData);

      const data = res.data;

      // ✅ store MULTIPLE history
      const history = JSON.parse(localStorage.getItem("history")) || [];
      history.push(data);
      localStorage.setItem("history", JSON.stringify(history));

      // also store last result (optional)
      localStorage.setItem("lastResult", JSON.stringify(data));

      // update UI
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Error analyzing resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="glass mt-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Drop Zone */}
      <div {...getRootProps()} className="dropzone">
        <input {...getInputProps()} />
        <p>📄 Drag & Drop Resume here or Click</p>
      </div>

      {/* Selected File */}
      {file && <p className="mt-2">Selected: {file.name}</p>}

      {/* Analyze Button */}
      <button className="btn-main mt-3" onClick={analyze}>
        {loading ? "Analyzing..." : "Analyze with AI 🚀"}
      </button>

      {/* Loading animation */}
      {loading && (
        <p className="mt-3 text-center">⏳ AI is analyzing resume...</p>
      )}

      {/* Result Dashboard */}
      {result && <ResultDashboard data={result} />}
    </motion.div>
  );
}

export default UploadBox;