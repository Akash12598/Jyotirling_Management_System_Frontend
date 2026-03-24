import React, { useEffect } from "react";
import "./AdminDash.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
  const navigate = useNavigate();

  
  useEffect(() => {
    axios.get(
      "http://localhost:8080/api/Admin/dashboard",
      { withCredentials: true } 
    )
      .then(res => {
        console.log("✅ Admin session valid");
      })
      .catch(() => {
        console.log("❌ No admin session");
        navigate("/admin"); 
      });
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/Admin/logout",
        {},
        { withCredentials: true }
      );
    } catch (e) {
      console.log(e);
    } finally {
      localStorage.clear();
      navigate("/");
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header-flex">
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} className="prominent-logout-btn">
          🚀 Logout
        </button>
      </div>

      <div className="admin-actions">
        <button onClick={() => navigate("/addslot")}>
          ➕ Add Slot
        </button>

        <button onClick={() => navigate("/SlotList")}>
          📅 Manage Slots
        </button>

        <button onClick={() => navigate("/addnotice")}>
          📢 Add Notice
        </button>

        <button onClick={() => navigate("/NoticeList")}>
          📋 Manage Notices
        </button>

        <button onClick={() => navigate("/admin-bookings")}>
          📜 View Bookings
        </button>


        <button onClick={() => navigate("/admin/donations")}>
          💰 Donation List
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;

