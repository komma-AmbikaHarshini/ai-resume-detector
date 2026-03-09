import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  // email format check
  const validEmail = (email) => {
    return /^[^@]+@[^@]+\.[^@]+$/.test(email);
  };

  // password rule: 4 letters + 4 numbers
  const validPassword = (pass) => {
    return /^[A-Za-z]{4}[0-9]{4}$/.test(pass);
  };

  const handleLogin = async () => {
    if (!validEmail(user)) {
      alert("Enter valid email format");
      return;
    }

    if (!validPassword(password)) {
      alert("Password must be 4 letters + 4 numbers");
      return;
    }

    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("user_id", data.user_id);
      navigate("/dashboard");
    } else {
      alert(data.msg);
    }
  };

  return (
    <div className="full-page">
      <motion.div className="glass login-box"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}>

        <h2>🔐 Login</h2>

        <input className="form-control mt-3"
          placeholder="Email"
          onChange={(e) => setUser(e.target.value)} />

        <input type="password" className="form-control mt-3"
          placeholder="Password (4 letters + 4 numbers)"
          onChange={(e) => setPassword(e.target.value)} />

        <button className="btn-main mt-3" onClick={handleLogin}>
          Login 🚀
        </button>

        <p className="mt-3">
          New user? <a href="/register">Register</a>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;