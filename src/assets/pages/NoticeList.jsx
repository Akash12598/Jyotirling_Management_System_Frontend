import React, { useEffect, useState } from "react";
import axios from "axios";
import "./NoticeList.css";
import { useNavigate } from "react-router-dom";

const ManageNotices = () => {
    const navigate = useNavigate();
    const [notices, setNotices] = useState([]);

    
    useEffect(() => {
        axios.get(
            "http://localhost:8080/api/Admin/dashboard",
            {
                withCredentials: true, 
            }
        ).catch(() => {
            navigate("/admin");
        });
    }, [navigate]);

    
    const loadNotices = async () => {
        try {
            const res = await axios.get(
                "http://localhost:8080/api/visitors/updates"
            );
            setNotices(res.data);
        } catch (err) {
            console.error("Error loading notices", err);
        }
    };

    
    useEffect(() => {
        loadNotices();
        const interval = setInterval(loadNotices, 5000);
        return () => clearInterval(interval);
    }, []);

    
    const deleteNotice = async (id) => {
        if (!window.confirm("Delete this notice?")) return;

        try {
            await axios.delete(
                `http://localhost:8080/api/admin/updates/${id}`,
                { withCredentials: true }
            );

            alert("✅ Notice deleted");
            loadNotices();

        } catch (err) {
            alert(err.response?.data || "Delete failed");
        }
    };

    return (
        <div className="notice-list-container">
            <button className="back-btn" onClick={() => navigate("/AdminDash")}>
                &larr; Back to Dashboard
            </button>
            <h2>Manage Notices</h2>

            {notices.length === 0 ? (
                <p className="no-notices-message">No notices available</p>
            ) : (
                <table className="notices-table">
                    <thead>
                        <tr>
                            <th>Temple</th>
                            <th>Type</th>
                            <th>Message</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {notices.map((notice) => (
                            <tr key={notice.id}>
                                <td>{notice.templeName}</td>
                                <td>
                                    <span className={`notice-type ${notice.type}`}>
                                        {notice.type === "warning"
                                            ? "⚠️ Warning"
                                            : notice.type === "info"
                                                ? "ℹ️ Info"
                                                : "✅ Success"}
                                    </span>
                                </td>
                                <td className="notice-message">{notice.message}</td>
                                <td>
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteNotice(notice.id)}
                                    >
                                        Delete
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

export default ManageNotices;

