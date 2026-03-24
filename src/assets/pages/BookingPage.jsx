import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookingPage.css";

const BookingPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const temple = state?.temple;

  if (!temple) {
    return <div className="error-msg">No temple selected. <button onClick={() => navigate("/dashpage")}>Go Home</button></div>;
  }

  return (
    <div className="booking-page">
      <header className="booking-header">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <h1>{temple.name} Services</h1>
      </header>

      <div className="booking-content">
        {}
        <div className="temple-hero">
          <img src={temple.image} alt={temple.name} className="hero-image" />
          <div className="hero-overlay">
            <h2>{temple.name} Dham</h2>
            <p>Experience the divine presence</p>
          </div>
        </div>

        {}
        <div className="booking-options-grid">
          {}
          <div className="option-card">
            <div className="option-icon" style={{ backgroundColor: "#FF9933" }}>
              🎟️
            </div>
            <h3>Darshan Ticket</h3>
            <p>Book your slot for a seamless darshan experience.</p>
            <button
              className="book-now-btn"
              style={{ backgroundColor: "#FF9933" }}
              onClick={() => navigate("/ticket-booking", { state: { temple } })}
            >
              Book Ticket
            </button>
          </div>

          {}
          <div className="option-card">
            <div className="option-icon" style={{ backgroundColor: "#E91E63" }}>
              🕉️
            </div>
            <h3>Book Pooja</h3>
            <p>Perform Rudrabhishek and other sacred rituals.</p>
            <button
              className="book-now-btn"
              style={{ backgroundColor: "#E91E63" }}
              onClick={() => alert("Pooja Booking Coming Soon!")}
            >
              Book Pooja
            </button>
          </div>

          {}
          <div className="option-card">
            <div className="option-icon" style={{ backgroundColor: "#4CAF50" }}>
              🙏
            </div>
            <h3>Donation</h3>
            <p>Support the temple development and anna daan.</p>
            <button
              className="book-now-btn"
              style={{ backgroundColor: "#4CAF50" }}
              onClick={() => navigate("/donation", { state: { temple } })}
            >
              Donate Now
            </button>
          </div>

          {}
          <div className="option-card">
            <div className="option-icon" style={{ backgroundColor: "#2196F3" }}>
              📜
            </div>
            <h3>History</h3>
            <p>Explore the divine history and significance.</p>
            <button
              className="book-now-btn"
              style={{ backgroundColor: "#2196F3" }}
              onClick={() => navigate("/temple-history", { state: { temple } })}
            >
              Read History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

