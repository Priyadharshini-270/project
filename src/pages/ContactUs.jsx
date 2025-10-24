import React from "react";
import Navbar from "../components/Navbar";

function ContactUs() {
  return (
    <div>
      <Navbar />
      <div className="contact-box">
        <h2>Contact Us</h2>
        <p>📞 Phone: +91 98765 43210</p>
        <p>📧 Email: support@hospital.com</p>
        <p>🏢 Address: 123 Health Street, Chennai</p>
      </div>
    </div>
  );
}

export default ContactUs;
