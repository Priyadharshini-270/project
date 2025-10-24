import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h1>🏥 Hospital Management</h1>
      <div>
        <Link to="/home">Home</Link>
        <Link to="/book">Book Appointments</Link>
        <Link to="/find">Find Doctors</Link>
        <Link to="/contact">Contact Us</Link>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
