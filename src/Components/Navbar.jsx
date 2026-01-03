import React from "react";

function Navbar({ setPage }) {
  return (
    <nav>
      <h1>SCMS</h1>
      <ul>
        <li onClick={() => setPage("Home")}>Home</li>
        <li onClick={() => setPage("Courses")}>Courses</li>
        <li onClick={() => setPage("Register")}>Register</li>
        <li onClick={() => setPage("Dashboard")}>Dashboard</li>
      </ul>
    </nav>
  );
}

export default Navbar;