import React, { useEffect, useState } from "react";
import "./Dash.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const jyotirlings = [
  { id: 1, name: "Somnath", image: "https://simhastha.org.in/uploads/images/202511/image_1920x1080_somnath-temple-history-architecture-myths-and-divine-legacy-of-india-s-first-jyotirlinga-bcd26f.webp" },
  { id: 2, name: "Mallikarjuna", image: "https://kirtankar.com/wp-content/uploads/2025/04/Mallikarjun-Jyotriling-Temple.jpg" },
  { id: 3, name: "Mahakaleshwar", image: "https://www.pilgrimagetour.in/blog/wp-content/uploads/2023/09/Mahakaleshwar-Temple-History.jpg" },
  { id: 4, name: "Omkareshwar", image: "https://touringwithpk.com/wp-content/uploads/2025/01/IMG_2545-2a.jpg" },
  { id: 5, name: "Kedarnath", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/1200px-Kedarnath_Temple_in_Rainy_season.jpg" },
  { id: 6, name: "Bhimashankar", image: "https://www.yourvacationtrip.com/wp-content/uploads/2023/12/bhimashankar-jyotirlinga-travellersofindia.com_.jpg" },
  { id: 7, name: "Kashi Vishwanath", image: "https://temple.yatradham.org/public/Product/temple/temple_To4YlfIJ_202308271009080.jpg" },
  { id: 8, name: "Trimbakeshwar", image: "https://www.mumbaipuneadventures.com/wp-content/uploads/2024/12/Trimbakeshwar-Jyotirlinga-Temple-rotated-1200x900.jpg" },
  { id: 9, name: "Vaidyanath", image: "https://behindeverytemple.org/wp-content/uploads/2020/09/Deoghar-Baidyanath-Temple.jpeg" },
  { id: 10, name: "Nageshwar", image: "https://www.trawell.in/admin/images/upload/900551700Dwarka_Nageshwar_Temple_main.jpg" },
  { id: 11, name: "Rameshwaram", image: "https://apnayatra.com/wp-content/uploads/2023/07/Rameshwaram-Jyotirlinga-Shivam-Temple0.jpg" },
  { id: 12, name: "Grishneshwar", image: "https://temple.yatradham.org/public/Product/temple/temple_yrYOBQZm_202506241253350.jpeg" }
];



const Dashpage = () => {
  const navigate = useNavigate();
  const [selectedTempleId, setSelectedTempleId] = useState(null);

  const [notices, setNotices] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    axios.get("http://localhost:8080/api/visitors/updates")
      .then(res => setNotices(res.data))
      .catch(err => console.log(err));
  }, []);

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



  


  const handleCardClick = (id) => {
    setSelectedTempleId(prev => (prev === id ? null : id));
  };

  const handleBookClick = (e, temple) => {
    e.stopPropagation();
    navigate("/booking", { state: { temple } });
  };

  return (
    <div className="dashboard-container">

      <header className="dashboard-header">
        <div className="header-logo">
          <span>12 Jyotirlinga Darshan – A Divine Journey Across India</span>
        </div>
        <nav className="header-nav">
          <span className="nav-link active">Dashboard</span>
          <Link to="/Profile"><span className="nav-link">Profile</span></Link>
          <Link to="/"><span className="nav-link">Logout</span></Link>
        </nav>
      </header>

      <div className="dashboard-content">

        <section className="welcome-section">
          <h2>Welcome {user?.firstname || "Devotee"} 🙏</h2>
          <p className="welcome-subtext">Your Jyotirling Darshan Dashboard</p>
        </section>

        <section className="jyotirling-grid">
          {jyotirlings.map((temple) => (
            <div
              key={temple.id}
              className={`jyotirling-card ${selectedTempleId === temple.id ? "active" : ""}`}
              onClick={() => handleCardClick(temple.id)}
            >
              <img src={temple.image} alt={temple.name} className="card-image" />
              {selectedTempleId === temple.id && (
                <div className="card-overlay">
                  <button
                    className="overlay-book-btn"
                    onClick={(e) => handleBookClick(e, temple)}
                  >
                    BOOK NOW
                  </button>
                </div>
              )}
              <div className="card-title">{temple.name}</div>
              <div className="om-symbol">ॐ</div>
            </div>
          ))}
        </section>

        <section className="dashboard-info-grid">

          <div className="info-card quick-actions-panel">
            <h3>Quick Actions</h3>
            <div className="action-buttons-container">
              <button
                className="btn-my-tickets"
                onClick={() => navigate('/my-tickets')}
              >
                My Booking
              </button>
              <button
                className="btn-my-donations"
                onClick={() => navigate('/my-donations')}
              >
                My Donations
              </button>
            </div>
          </div>

          <div className="info-card updates-panel">
            <h3>📢 Latest Updates</h3>
            <div className="updates-list">
              {notices.length === 0 && <p>No updates available</p>}

              {notices.map((n) => (
                <div key={n.id} className={`update-item ${n.type}`}>
                  <span className="update-icon">
                    {n.type === "warning" ? "⚠️" : n.type === "info" ? "ℹ️" : "✅"}
                  </span>
                  <p>
                    <strong>{n.templeName}</strong> {n.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Dashpage;

