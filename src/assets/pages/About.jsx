import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <header className="about-header">
                <h1>About Us</h1>
                <p style={{ fontSize: '1.2rem', color: '#666' }}>Bridging Spirituality with Technology</p>
            </header>

            <section className="about-section">
                <div className="section-content">
                    <h2>Our Mission</h2>
                    <p>
                        The <strong>Jyotirling Darshan Ticket Booking System</strong> is an innovative platform dedicated to simplifying the spiritual journey of millions of devotees. Our primary goal is to eliminate the hassles of long queues and uncertain waiting times by providing a seamless online booking experience for all 12 Jyotirlinga temples.
                    </p>
                    <p>
                        We believe that technology should serve as a bridge to divinity, ensuring that every devotee gets a peaceful and organized darshan experience.
                    </p>
                </div>
            </section>

            <div className="features-grid">
                <div className="feature-card">
                    <div className="feature-icon">🚀</div>
                    <h3>Fast & Easy Booking</h3>
                    <p>Book your darshan slots in seconds with our user-friendly interface designed for everyone.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <h3>Secure & Reliable</h3>
                    <p>Your data and payments are protected with top-tier security measures for worry-free transactions.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">⏳</div>
                    <h3>Time Saving</h3>
                    <p>Skip the long queues at the temple. Pre-book your slot and utilize your time for prayers.</p>
                </div>
            </div>

            <section className="about-section" style={{ marginTop: '60px' }}>
                <div className="section-content">
                    <h2>How It Works</h2>
                    <p>
                        Our system connects devotees directly with temple authorities through a centralized digital platform. Users can easily register, explore available time slots for different Jyotirlingas, and secure their booking instantly.
                    </p>
                    <p>
                        We also provide features like digital tickets, history tracking, and specialized pooja bookings to cater to all your spiritual needs.
                    </p>
                </div>
            </section>

            <div className="cta-section">
                <h2>Ready for Darshan?</h2>
                <p>Join thousands of happy devotees who book with us every day.</p>
            </div>
        </div>
    );
};

export default About;

