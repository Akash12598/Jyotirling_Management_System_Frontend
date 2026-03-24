import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-container">
            <header className="contact-header">
                <h1>Contact Us</h1>
                <p>
                    If you have any questions, suggestions, or need assistance regarding the Jyotirling Darshan Ticket Booking System, please feel free to contact us. Our support team is always ready to help you.
                </p>
            </header>

            <div className="contact-grid">
                <div className="contact-card">
                    <div className="card-icon">📧</div>
                    <h3>Email Us</h3>
                    <p>support@jyotirlingdarshan.com</p>
                </div>
                <div className="contact-card">
                    <div className="card-icon">📞</div>
                    <h3>Call Us</h3>
                    <p>+91 9373341353</p>
                </div>
                <div className="contact-card">
                    <div className="card-icon">📍</div>
                    <h3>Visit Us</h3>
                    <p>Jyotirling Darshan Booking Office, Maharashtra, India</p>
                </div>
            </div>

            <div className="info-section">
                <div className="info-block">
                    <h2>Support Hours</h2>
                    <ul className="hours-list">
                        <li><span>🕘</span> Monday to Saturday: 9:00 AM – 6:00 PM</li>
                        <li><span>🕉️</span> Sunday & Public Holidays: Limited Support</li>
                    </ul>
                </div>

                <div className="info-block">
                    <h2>Feedback</h2>
                    <p className="feedback-text">
                        We value your feedback and suggestions. Your input helps us improve our services and provide a better darshan booking experience for devotees.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Contact;

