import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: ""
  });

  // Email validation
  const validEmail = (email) => /^[^@]+@[^@]+\.[^@]+$/.test(email);

  // Password: 4 letters + 4 numbers
  const validPassword = (pass) => /^[A-Za-z]{4}[0-9]{4}$/.test(pass);

  const handleRegister = async () => {
    // Frontend validation first
    if (!form.name || !form.username || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    if (!validEmail(form.email)) {
      alert("Enter valid email format");
      return;
    }

    if (!validPassword(form.password)) {
      alert("Password must be 4 letters + 4 numbers (no symbols)");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registered successfully ✅");
        navigate("/");
      } else {
        alert(data.msg);
      }

    } catch (err) {
      console.error(err);
      alert("Backend connection failed ❌");
    }
  };

  return (
    <div className="full-page">
      <motion.div
        className="glass login-box"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>📝 Create Account</h2>

        <input
          className="form-control mt-3"
          placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="form-control mt-3"
          placeholder="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          className="form-control mt-3"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="form-control mt-3"
          placeholder="Password (abcd1234)"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="btn-main mt-3" onClick={handleRegister}>
          Register 🚀
        </button>

        <p className="mt-3">
          Already have account? <a href="/">Login</a>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;