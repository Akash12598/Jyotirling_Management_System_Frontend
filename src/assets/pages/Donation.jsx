import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Donation.css";

const Donation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { temple } = location.state || {};

    const [amount, setAmount] = useState("");
    const [custAmount, setCustAmount] = useState("");
    const [donorName, setDonorName] = useState("");
    const [paymentMode, setPaymentMode] = useState("UPI");
    const [loading, setLoading] = useState(false);

    if (!temple) {
        return (
            <div className="error-msg">
                No temple selected.
                <button onClick={() => navigate("/dashpage")}>Go Home</button>
            </div>
        );
    }

    const handleDonate = async () => {
        const donationAmt = custAmount || amount;

        if (!donationAmt) {
            alert("Please select or enter a donation amount.");
            return;
        }


        if (!donorName) {
            alert("Please enter your name.");
            return;
        }

        const userEmail = localStorage.getItem("email");
        const donationData = {
            templeName: temple.name,
            donorName: donorName,
            email: userEmail,
            amount: donationAmt,
            paymentMode: paymentMode,
            status: "PAID"
        };

        try {
            setLoading(true);

            await axios.post(
                "http://localhost:8080/donation/add",
                donationData,
                { withCredentials: true }
            );

            
            navigate("/donation-success", {
                state: { donationData }
            });

        } catch (error) {
            console.error("Donation failed:", error);
            alert("Donation failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="donation-page">
            <div className="donation-card">

                <div className="card-header">
                    <h1>Make a Donation</h1>
                    <p className="temple-name">Support {temple.name} Dham</p>
                </div>

                <div className="scrollable-content">

                    <div className="form-section">
                        <h3>Select Donation Amount</h3>
                        <div className="amount-grid">
                            {[101, 251, 501, 1001, 2100, 5100].map((val) => (
                                <button
                                    key={val}
                                    className={`amount-btn ${amount === val ? "selected" : ""}`}
                                    onClick={() => {
                                        setAmount(val);
                                        setCustAmount("");
                                    }}
                                >
                                    ₹{val}
                                </button>
                            ))}
                        </div>

                        <div className="input-group mt-3">
                            <label>Or Enter Custom Amount</label>
                            <input
                                type="number"
                                placeholder="Enter amount in ₹"
                                value={custAmount}
                                onChange={(e) => {
                                    setCustAmount(e.target.value);
                                    setAmount("");
                                }}
                                className="custom-amount-input"
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Donor Details</h3>

                        <div className="input-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={donorName}
                                onChange={(e) => setDonorName(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label>Payment Mode</label>
                            <select
                                value={paymentMode}
                                onChange={(e) => setPaymentMode(e.target.value)}
                            >
                                <option value="UPI">UPI (GPay, PhonePe, Paytm)</option>
                                <option value="Card">Credit / Debit Card</option>
                                <option value="NetBanking">Net Banking</option>
                            </select>
                        </div>
                    </div>

                </div>

                <div className="card-footer">
                    <div className="total-donation">
                        <span>Total Donation:</span>
                        <strong>₹{custAmount || amount || 0}</strong>
                    </div>

                    <div className="action-buttons">
                        <button className="cancel-btn" onClick={() => navigate(-1)}>
                            Cancel
                        </button>
                        <button
                            className="donate-btn"
                            onClick={handleDonate}
                            disabled={loading}
                        >
                            {loading ? "Processing..." : "Donate Now"}
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Donation;

