import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './MyDonations.css';

const MyDonations = () => {
    const navigate = useNavigate();
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const email = localStorage.getItem("email");
        console.log("EMAIL FROM STORAGE:", email);

        if (!email) {
            navigate("/login");
            return;
        }

        axios.get(`http://localhost:8080/donation/user/${email}`, { withCredentials: true })
            .then(response => {
                console.log("DONATIONS FROM API:", response.data); 
                setDonations(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching donations:", error);
                setLoading(false);
            });
    }, [navigate]);

    return (
        <div className="my-donations-container">
            <button className="back-btnbtn" onClick={() => navigate('/Dashpage')}>
                Back
            </button>

            <header className="my-donations-header">
                <h1>My Donations 🙏</h1>
                <p>Thank you for your generous support to the Jyotirlingas</p>
            </header>

            {loading ? (
                <div className="loading-spinner">Loading your donation history...</div>
            ) : donations.length === 0 ? (
                <div className="no-donations-view">
                    <h2>No donations found.</h2>
                    <p>Your contributions help in the maintenance and service of these divine shrines.</p>
                    <button className="donate-now-btn" onClick={() => navigate('/dashpage')}>
                        Support a Temple
                    </button>
                </div>
            ) : (
                <div className="donations-grid">
                    {donations.map((donation, index) => (
                        <div key={index} className="donation-card">
                            <div className="donation-status-badge status-paid">
                                {donation.status || 'PAID'}
                            </div>

                            <div className="donation-header">
                                <h3>{donation.templeName}</h3>
                            </div>

                            <div className="donation-body">
                                <div className="donation-info-row">
                                    <span className="d-label">Donor Name</span>
                                    <span className="d-value">{donation.donorName}</span>
                                </div>
                                <div className="donation-info-row">
                                    <span className="d-label">Amount Paid</span>
                                    <span className="d-value">₹{donation.amount}</span>
                                </div>
                                <div className="donation-info-row">
                                    <span className="d-label">Payment Mode</span>
                                    <span className="d-value">{donation.paymentMode}</span>
                                </div>
                                <div className="donation-info-row">
                                    <span className="d-label">Date</span>
                                    <span className="d-value">
                                        {new Date(donation.donationDate).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyDonations;

