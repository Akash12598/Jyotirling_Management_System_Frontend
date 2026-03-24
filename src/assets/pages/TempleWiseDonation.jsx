import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminDonation.css";

const TempleWiseDonation = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await axios.get(
                "http://localhost:8080/donation/temple-wise",
                { withCredentials: true }
            );
            setData(res.data);
        } catch (error) {
            console.error("Error fetching temple-wise donations:", error);
        }
    };

    return (
        <div className="admin-donation-page">
            <div className="admin-header-section">
                <div>
                    <button className="back-btn" onClick={() => navigate("/AdminDash")}>
                        ← Dashboard
                    </button>
                    <h2 style={{ marginTop: '15px' }}>🛕 Temple-wise Donation Report</h2>
                </div>
            </div>

            <div className="table-container">
                <table className="donation-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Temple Name</th>
                            <th style={{ textAlign: 'right' }}>Total Donation (₹)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.length > 0 ? (
                            data.map((row, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td style={{ fontWeight: '600' }}>{row[0]}</td>
                                    <td className="amount-cell" style={{ textAlign: 'right' }}>
                                        ₹{row[1]}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" style={{ textAlign: 'center', padding: '30px' }}>
                                    No records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TempleWiseDonation;
