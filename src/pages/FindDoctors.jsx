import React from "react";
import Sidebar from "../components/Sidebar";

function FindDoctors() {
  const doctors = [
    { name: "Dr. Arjun Kumar", specialization: "Cardiologist" },
    { name: "Dr. Meena Sharma", specialization: "Pediatrician" },
    { name: "Dr. Rajesh Das", specialization: "Orthopedic" },
  ];

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <h2>Find Doctors</h2>
        <div className="doctor-list">
          {doctors.map((doc, i) => (
            <div key={i} className="doctor-card">
              <h3>{doc.name}</h3>
              <p>{doc.specialization}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FindDoctors;
