import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-container">

        {/* LEFT FORM */}
        <div className="contact-left">
          <h2>GET IN TOUCH</h2>
          <div className="line"></div>
          <p>
            Please fill out the form below to send us an email and we will get
            back to you as soon as possible.
          </p>

          <form>
            <div className="input-row">
              <input type="text" placeholder="Name" />
              <input type="email" placeholder="Email" />
            </div>

            <textarea placeholder="Message"></textarea>

            <button>SEND MESSAGE</button>
          </form>
        </div>

        {/* RIGHT INFO */}
        <div className="contact-right">
          <h3>Contact Info</h3>

          <p><span>📍</span> Address</p>
          <p>4321 California St, San Francisco, CA 12345</p>

          <p><span>📞</span> Phone</p>
          <p>+1 123 456 1234</p>

          <p><span>✉️</span> Email</p>
          <p>info@company.com</p>
        </div>

      </div>
    </div>
  );
};

export default Contact;
