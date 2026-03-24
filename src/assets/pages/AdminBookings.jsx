import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminBookings.css";

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();

   useEffect(() => {
    axios.get("http://localhost:8080/api/Admin/all-bookings", {
        withCredentials: true   
    })
    .then(res => {
        console.log(res.data);  
        setBookings(res.data);
    })
    .catch(err => {
        console.error("Error fetching bookings:", err);
        if (err.response?.status === 401) {
            navigate("/AdminLogin");
        }
    });
}, []);


    return (
        <div className="admin-bookings-container">
            <button className="back-btn" onClick={() => navigate('/AdminDash')}>
                &larr; Back to Dashboard
            </button>

            <h2>All Bookings History</h2>

            {bookings.length === 0 ? (
                <p className="no-bookings-message">No bookings found.</p>
            ) : (
                <table className="bookings-table">
                    <thead>
                        <tr>
                            <th>Ref ID</th>
                            <th>User Email</th>
                            <th>Temple</th>
                            <th>Date</th>
                            <th>Slot</th>
                            <th>Persons</th>
                            <th>Cost</th>
                            <th>Payment Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking, index) => (
                            <tr key={index}>
                                <td>{booking.refId || "N/A"}</td>
                                <td>{booking.user?.email || "N/A"}</td>
                                <td>{booking.templeName}</td>
                                <td>{booking.date}</td>
                                <td>{booking.slot}</td>
                                <td>{booking.totalPersons}</td>
                                <td>{booking.paymentStatus}</td>
                                <td>₹{booking.totalCost}</td>
                                <td>
                                    <button
                                        className="action-btn"
                                        onClick={() => window.open(`http://localhost:8080/api/passes/download-ticket/${booking.refId}`, "_blank")}
                                    >
                                        View Ticket
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default AdminBookings;

