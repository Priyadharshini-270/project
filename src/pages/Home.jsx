/*import React from "react";
import Sidebar from "../components/Sidebar";
import hospital from "../assets/hospital.jpg";

function Home() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <img src={hospital} alt="Hospital" className="hospital-img" />
      </div>
    </div>
  );
}

export default Home;
*/
/*import React from "react";
import { useNavigate } from "react-router-dom";
import hospital from "../assets/hospital.jpg";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="home-container">
  
      <aside className="sidebar">
        <h2>🏥 Hospital</h2>
        <ul>
          <li>Home</li>
          <li>Book Appointments</li>
          <li>Find Doctors</li>
          <li>Contact Us</li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      
      <main className="home-main">
        <div className="home-content">
          <h1>Welcome to Our Hospital Portal</h1>
          <p>Manage appointments, doctors, and more — all in one place!</p>
           <div className="main-content">
        <img src={hospital} alt="Hospital" className="hospital-img" />
      </div>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quas neque sequi id excepturi perspiciatis provident, natus aperiam in, maxime quod deleniti tempore itaque veritatis aliquam cum? Eius corrupti repellendus quos!</p>
        </div>
      </main>
    </div>
  );
}

export default Home;
*/
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="home-container">
      <aside className="sidebar">
        <h2>🏥 Hospital</h2>
        <ul>
          <li onClick={() => navigate("/home")}>Home</li>
          <li onClick={() => navigate("/book")}>Book Appointments</li>
          <li onClick={() => navigate("/find")}>Find Doctors</li>
          <li onClick={() => navigate("/contact")}>Contact Us</li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="home-main">
        <img
          src="hospital.jpg"
          alt="Hospital"
          className="home-image"
        />
      </main>
    </div>
  );
}

export default Home;

