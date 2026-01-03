import { useState } from "react";

function Register({ setIsRegistered, setPage }) {
  const [isLogin, setIsLogin] = useState(false);
  const storedStudent = JSON.parse(localStorage.getItem("student"));

  const handleRegister = (e) => {
    e.preventDefault();

    const student = {
      name: e.target.name.value,
      email: e.target.email.value,
    };

    localStorage.setItem("student", JSON.stringify(student));
    setIsRegistered(true);
    setPage("Dashboard");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;

    if (storedStudent && storedStudent.email === email) {
      setIsRegistered(true);
      setPage("Dashboard");
    } else {
      alert("Student not registered");
    }
  };

  return (
    <div className="page">
      <h2>{isLogin ? "Student Login" : "Student Registration"}</h2>

      {!isLogin ? (
        <form onSubmit={handleRegister}>
          <p>
            <label>Name</label><br />
            <input name="name" required />
          </p>

          <p>
            <label>Email</label><br />
            <input name="email" type="email" required />
          </p>

          <button type="submit">Register</button>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <p>
            <label>Email</label><br />
            <input name="email" type="email" required />
          </p>

          <button type="submit">Login</button>
        </form>
      )}

      <p style={{ marginTop: "10px" }}>
        {isLogin ? "New student?" : "Already registered?"}{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Register" : "Login"}
        </span>
      </p>
    </div>
  );
}

export default Register;