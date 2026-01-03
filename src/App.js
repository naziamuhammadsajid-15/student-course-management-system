import "./App.css";
import { useState } from "react";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const [page, setPage] = useState("Home");
  const [isRegistered, setIsRegistered] = useState(
    localStorage.getItem("student") ? true : false
  );

  return (
    <div>
      <Navbar setPage={setPage} />

      {page === "Home" && <Home />}
      {page === "Courses" && <Courses />}

      {page === "Register" && (
        <Register
          setIsRegistered={setIsRegistered}
          setPage={setPage}
        />
      )}

      {page === "Dashboard" &&
        (isRegistered ? (
          <Dashboard
            setIsRegistered={setIsRegistered}
            setPage={setPage}
          />
        ) : (
          <Register
            setIsRegistered={setIsRegistered}
            setPage={setPage}
          />
        ))}
    </div>
  );
}

export default App;