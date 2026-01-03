function Dashboard({ setIsRegistered, setPage }) {
  const student = JSON.parse(localStorage.getItem("student"));

  const handleLogout = () => {
    localStorage.removeItem("student");
    setIsRegistered(false);
    setPage("Register");
  };

  if (!student) {
    return <h3>Please register or login first</h3>;
  }

  return (
    <div className="page">
      <h2>Student Course Management System - Dashboard</h2>

      {/* Profile Card */}
      <div className="card profile-card">
        <h3>Student Profile</h3>
        <p><b>Name:</b> {student.name}</p>
        <p><b>Email:</b> {student.email}</p>
        <p><b>Status:</b> Active</p>
      </div>

      {/* Stats */}
      <div className="stats-container">
        <div className="card stat-card">
          <h3>5</h3>
          <p>Total Courses</p>
        </div>

        <div className="card stat-card">
          <h3>1</h3>
          <p>Registered Student</p>
        </div>

        <div className="card stat-card">
          <h3>✔</h3>
          <p>Account Verified</p>
        </div>
      </div>

      {/* Motivation */}
      <div className="card motivation-card">
        <p>
          🎯 You are successfully registered.  
          Start learning and explore your courses!
        </p>
      </div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;