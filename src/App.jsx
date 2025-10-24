import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import BookAppointment from "./pages/BookAppointment";
import FindDoctors from "./pages/FindDoctors";
import ContactUs from "./pages/ContactUs";

function App() {
  const isAuth = () => !!localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={isAuth() ? <Home /> : <Navigate to="/" />} />
      <Route path="/book" element={isAuth() ? <BookAppointment /> : <Navigate to="/" />} />
      <Route path="/find" element={isAuth() ? <FindDoctors /> : <Navigate to="/" />} />
      <Route path="/contact" element={isAuth() ? <ContactUs /> : <Navigate to="/" />} />
    </Routes>
  );
}

export default App;
