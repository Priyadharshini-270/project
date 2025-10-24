import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2>🏥 Hospital</h2>
      <nav>
        <Link to="/home">🏠 Home</Link>
        <Link to="/book">📅 Book Appointments</Link>
        <Link to="/find">👨‍⚕️ Find Doctors</Link>
        <Link to="/contact">📞 Contact Us</Link>
      </nav>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Sidebar;
