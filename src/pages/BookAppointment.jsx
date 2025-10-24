import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

function BookAppointment() {
  const [form, setForm] = useState({ name: "", doctor: "", date: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.doctor && form.date) {
      alert("Appointment booked successfully!");
      setForm({ name: "", doctor: "", date: "" });
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <form className="book-form" onSubmit={handleSubmit}>
          <h2>Book Appointment</h2>
          <input name="name" placeholder="Patient Name" value={form.name} onChange={handleChange} />
          <input name="doctor" placeholder="Doctor Name" value={form.doctor} onChange={handleChange} />
          <input type="date" name="date" value={form.date} onChange={handleChange} />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;

