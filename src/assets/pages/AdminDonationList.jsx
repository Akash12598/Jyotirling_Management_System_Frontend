import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminDonation.css";

const AdminDonationList = () => {
    const navigate = useNavigate();
    const [donations, setDonations] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        fetchDonations();
        fetchTotal();
    }, []);

    const fetchDonations = async () => {
        try {
            const res = await axios.get(
                "http://localhost:8080/donation/all",
                { withCredentials: true }
            );
            setDonations(res.data);
        } catch (error) {
            console.error("Error fetching donations:", error);
        }
    };

    const fetchTotal = async () => {
        try {
            const res = await axios.get(
                "http://localhost:8080/donation/total",
                { withCredentials: true }
            );
            setTotal(res.data || 0);
        } catch (error) {
            console.error("Error fetching total:", error);
        }
    };

    return (
        <div className="admin-donation-page">
            <div className="admin-header-section">
                <div>
                    <button className="back-btn" onClick={() => navigate("/AdminDash")}>
                        ← Dashboard
                    </button>
                    <h2 style={{ marginTop: '15px' }}>🙏 Donation Records</h2>
                </div>
                <div className="total-box">
                    <span>💰</span>
                    <h3>Total Collection: ₹{total}</h3>
                </div>
            </div>

            <div className="table-container">
                <table className="donation-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Donor Name</th>
                            <th>Temple</th>
                            <th>Amount</th>
                            <th>Payment Mode</th>
                            <th>Status</th>
                            <th>Date & Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {donations.length > 0 ? (
                            donations.map((d, i) => (
                                <tr key={d.id}>
                                    <td>{i + 1}</td>
                                    <td style={{ fontWeight: '600' }}>{d.donorName}</td>
                                    <td>{d.templeName}</td>
                                    <td className="amount-cell">₹{d.amount}</td>
                                    <td>{d.paymentMode}</td>
                                    <td>
                                        <span className="status-badge success-badge">
                                            {d.status || "Success"}
                                        </span>
                                    </td>
                                    <td className="date-cell">
                                        {new Date(d.donationDate).toLocaleString()}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '30px' }}>
                                    No donations found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default AdminDonationList;

