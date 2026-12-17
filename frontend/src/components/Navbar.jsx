import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav>
      <h2>KnowSphere AI</h2>

      <div className="nav-links">
        <a href="#">Dashboard</a>
        <a href="#">Documents</a>
        <a href="#">Chat</a>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
