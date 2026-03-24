import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyTickets.css';

const MyTickets = () => {
    const navigate = useNavigate();
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        const email = localStorage.getItem("email");

        if (!email) {
            navigate("/login");
            return;
        }

        fetch(`http://localhost:8080/api/passes/my-tickets/${email}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch tickets");
                }
                return response.json();
            })
            .then(data => {
                console.log("Tickets from backend:", data);
                setTickets(data);
            })
            .catch(error => {
                console.error("Error:", error);
            });
    }, [navigate]);


    const isTicketValid = (ticketDate) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tDate = new Date(ticketDate);
        return tDate >= today;
    };

    return (
        <div className="my-tickets-container">
            <header className="my-tickets-header">
                <button className="back-nav-btn" onClick={() => navigate(-1)}>&larr; Back</button>
                <h1>My Booked Tickets</h1>
            </header>

            {tickets.length === 0 ? (
                <div className="no-tickets-view">
                    <h2>No tickets booked yet.</h2>
                    <button className="book-now-btn" onClick={() => navigate('/dashpage')}>
                        Book a Ticket Now
                    </button>
                </div>
            ) : (
                <div className="tickets-grid">
                    {tickets.map((ticket, index) => {
                        const isValid = isTicketValid(ticket.date);
                        return (
                            <div
                                key={index}
                                className={`ticket-card ${isValid ? 'active' : 'invalid'}`}
                            >
                                <div className={`ticket-status-badge ${isValid ? 'status-active' : 'status-invalid'}`}>
                                    {isValid ? 'Active' : 'Expired / Invalid'}
                                </div>

                                <div className="ticket-header">
                                    <h3>{ticket.templeName}</h3>
                                </div>

                                <div className="ticket-body">
                                    <div className="ticket-info-row">
                                        <span className="t-label">Date</span>
                                        <span className="t-value">{ticket.date}</span>
                                    </div>
                                    <div className="ticket-info-row">
                                        <span className="t-label">Slot</span>
                                        <span className="t-value">{ticket.slot}</span>
                                    </div>
                                    <div className="ticket-info-row">
                                        <span className="t-label">Persons</span>
                                        <span className="t-value">{ticket.totalPersons}</span>
                                    </div>
                                    <div className="ticket-info-row">
                                        <span className="t-label">Amount Paid</span>
                                        <span className="t-value">₹{ticket.totalCost}</span>
                                    </div>
                                    <div className="ticket-info-row">
                                        <span className="t-label">Ref ID</span>
                                        <span className="t-value">{ticket.refId || 'N/A'}</span>
                                    </div>
                                    <button
                                        className="download-btn"
                                        onClick={() =>
                                            window.open(
                                                `http://localhost:8080/api/passes/download-ticket/${ticket.refId}`,
                                                "_blank"
                                            )
                                        }
                                    >
                                        Download PDF
                                    </button>

                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MyTickets;
