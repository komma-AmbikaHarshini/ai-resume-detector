import React from "react";
import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">
        <FaRobot size={25} style={{marginRight:"10px"}}/>
        <FaRobot /> AI Resume Verifier
      </span>
    </nav>
  );
}

export default Navbar;