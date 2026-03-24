import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PaymentPage.css";

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const bookingData = location.state?.bookingData;
    const [refId, setRefId] = useState(null);
    const [paymentStatus, setPaymentStatus] = useState("pending");

    if (!bookingData) {
        return (
            <div className="payment-container error">
                <h2>No booking details found.</h2>
                <button onClick={() => navigate("/dashpage")}>
                    Back to Home
                </button>
            </div>
        );
    }

    const handlePayment = async () => {
        setPaymentStatus("processing");

        try {

            const user = JSON.parse(localStorage.getItem("user"));

            if (!user || !user.email) {
                alert("User not logged in. Please login again.");
                navigate("/login");
                return;
            }

            const email = user.email;


            const response = await fetch(
                `http://localhost:8080/api/passes/save/${email}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(bookingData),
                }
            );

            if (!response.ok) {
                throw new Error("Booking failed");
            }

            const savedBooking = await response.json();

            setRefId(savedBooking.refId);
            setPaymentStatus("success");

        } catch (error) {
            console.error(error);
            alert("Payment failed. Please try again.");
            setPaymentStatus("pending");
        }
    };


    if (paymentStatus === "success") {
        return (
            <div className="payment-container success-view">
                <div className="success-card">
                    <div className="icon-circle">✓</div>

                    <h2>Booking Confirmed!</h2>

                    <p>
                        Your darshan at{" "}
                        <strong>{bookingData.templeName}</strong> is confirmed.
                    </p>

                    <div className="ticket-details">
                        <p><strong>Date:</strong> {bookingData.date}</p>
                        <p><strong>Slot:</strong> {bookingData.slot}</p>
                        <p><strong>Persons:</strong> {bookingData.totalPersons}</p>
                        <p><strong>Ref ID:</strong> {refId}</p>
                    </div>

                    <div className="button-group">
                        <button
                            className="home-btn"
                            onClick={() => navigate("/dashpage")}
                        >
                            Return to Dashboard
                        </button>

                        <button
                            className="download-btn"
                            onClick={() =>
                                window.open(
                                    `http://localhost:8080/api/passes/download-ticket/${refId}`,
                                    "_blank"
                                )
                            }
                        >
                            Download Ticket (PDF)
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    
    return (
        <div className="payment-page">
            <div className="payment-card">
                <h1>Payment Gateway</h1>

                <div className="amount-display">
                    <span>Amount to Pay</span>
                    <h2>₹{bookingData.totalCost}</h2>
                </div>

                <div className="order-summary">
                    <h3>Order Summary</h3>

                    <div className="summary-item">
                        <span>Temple</span>
                        <span>{bookingData.templeName}</span>
                    </div>

                    <div className="summary-item">
                        <span>Date</span>
                        <span>{bookingData.date}</span>
                    </div>

                    <div className="summary-item">
                        <span>Persons</span>
                        <span>{bookingData.totalPersons}</span>
                    </div>

                    <div className="summary-item">
                        <span>Slot</span>
                        <span>{bookingData.slot}</span>
                    </div>
                </div>

                <div className="payment-action">
                    <button
                        className="pay-btn"
                        onClick={handlePayment}
                        disabled={paymentStatus === "processing"}
                    >
                        {paymentStatus === "processing"
                            ? "Processing..."
                            : `Pay ₹${bookingData.totalCost}`}
                    </button>

                    <button
                        className="cancel-pay-btn"
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;

