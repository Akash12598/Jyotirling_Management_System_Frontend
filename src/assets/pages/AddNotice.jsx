import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AddNotice.css";
import { useNavigate } from "react-router-dom";

const AddNotice = () => {
    const navigate = useNavigate();

    const [templeName, setTempleName] = useState("");
    const [noticeType, setNoticeType] = useState("info");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const templesList = [
        "Somnath",
        "Mallikarjuna",
        "Mahakaleshwar",
        "Omkareshwar",
        "Kedarnath",
        "Bhimashankar",
        "Kashi Vishwanath",
        "Trimbakeshwar",
        "Vaidyanath",
        "Nageshwar",
        "Rameshwaram",
        "Grishneshwar",
        "All Temples"
    ];

    useEffect(() => {
        axios.get(
            "http://localhost:8080/api/Admin/dashboard",
            {
                withCredentials: true, // 🔴 VERY IMPORTANT
            }
        ).catch(() => {
            navigate("/admin");
        });
    }, []);

    const submitNotice = async () => {
        if (!templeName || !message.trim()) {
            alert("⚠️ Temple and Message are required!");
            return;
        }

        setLoading(true);

        try {
            await axios.post(
                "http://localhost:8080/api/Admin/updates",
                {
                    templeName,
                    type: noticeType,
                    message
                },
                { withCredentials: true }
            );



            alert("✅ Notice posted successfully!");
            navigate("/AdminDash");
        } catch (error) {
            console.error("Error adding notice:", error);
            alert("❌ Failed to add notice. Please login as admin.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-notice-container">
            <div className="add-notice-form">
                <button className="back-btn" onClick={() => navigate("/AdminDash")}>
                    &larr; Back to Dashboard
                </button>

                <h2>📢 Add New Notice</h2>

                <label>Select Temple</label>
                <select
                    value={templeName}
                    onChange={(e) => setTempleName(e.target.value)}
                >
                    <option value="">-- Select Temple --</option>
                    {templesList.map((t) => (
                        <option key={t} value={t}>{t}</option>
                    ))}
                </select>

                <label>Notice Type</label>
                <select
                    value={noticeType}
                    onChange={(e) => setNoticeType(e.target.value)}
                >
                    <option value="info">ℹ️ Info (General Info)</option>
                    <option value="warning">⚠️ Warning (Closure / Weather)</option>
                    <option value="success">✅ Success (Reopen / Timings)</option>
                </select>

                <label>Message</label>
                <textarea
                    rows="5"
                    placeholder="Enter notice message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                <div className="form-actions">
                    <button
                        className="btn-cancel"
                        onClick={() => navigate("/AdminDash")}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn-submit"
                        onClick={submitNotice}
                        disabled={loading}
                    >
                        {loading ? "Posting..." : "Post Notice"}
                    </button>
                </div>

            </div>
        </div>
    );
};
export default AddNotice;

