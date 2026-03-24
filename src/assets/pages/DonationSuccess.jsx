import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DonationSuccess.css";

const DonationSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { donationData } = location.state || {};

    if (!donationData) {
        return (
            <div className="success-container">
                <div className="error-card">
                    <h2>No Donation Data Found</h2>
                    <button onClick={() => navigate("/")}>Back to Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="success-page">
            <div className="success-container">
                <div className="success-icon">
                    <div className="checkmark-circle">
                        <div className="checkmark"></div>
                    </div>
                </div>

                <h1 className="success-title">Payment Successful!</h1>
                <p className="success-subtitle">Thank you for your generous donation.</p>

                <div className="receipt-card" id="donation-receipt">
                    <div className="receipt-header">
                        <h2>Donation Receipt</h2>
                        <p>{donationData.templeName} Dham</p>
                    </div>

                    <div className="receipt-body">
                        <div className="receipt-row">
                            <span>Donor Name:</span>
                            <strong>{donationData.donorName}</strong>
                        </div>
                        <div className="receipt-row">
                            <span>Amount Paid:</span>
                            <strong className="amount">₹{donationData.amount}</strong>
                        </div>
                        <div className="receipt-row">
                            <span>Payment Mode:</span>
                            <strong>{donationData.paymentMode}</strong>
                        </div>
                        <div className="receipt-row">
                            <span>Date & Time:</span>
                            <strong>{new Date().toLocaleString()}</strong>
                        </div>
                        <div className="receipt-row">
                            <span>Transaction Status:</span>
                            <strong className="status-success">SUCCESS</strong>
                        </div>
                    </div>

                    <div className="receipt-footer">
                        <p>This is a computer-generated receipt.</p>
                    </div>
                </div>

                <div className="success-actions">
                    <button className="download-btn" onClick={() => window.print()}>
                        Download Receipt (PDF)
                    </button>
                    <button className="home-btn" onClick={() => navigate("/dashpage")}>
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DonationSuccess;

