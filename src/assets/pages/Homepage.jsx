import React, { useState } from "react";
import "./Homepage.css";
import axios from "axios";
import { Link, NavLink, useNavigate } from "react-router-dom";

// Slider Images
const sliderImages = [
  "https://saishishirtours.in/wp-content/uploads/2022/12/Somnath-Jyotirlinga.webp",
  "https://saishishirtours.in/wp-content/uploads/2022/12/Mallikarjuna-Jyotirlinga.webp",
  "https://saishishirtours.in/wp-content/uploads/2022/12/Mahakaleshwar-Jyotirlinga.webp",
  "https://saishishirtours.in/wp-content/uploads/2022/12/Omkareshwar-Jyotirlinga.webp",
  "https://saishishirtours.in/wp-content/uploads/2022/12/Kedarnath-Jyotirlinga.webp",
  "https://saishishirtours.in/wp-content/uploads/2022/12/Bhimashankar-Jyotirlinga.webp",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kashi_Vishwanath_Temple_Banaras.jpg/1200px-Kashi_Vishwanath_Temple_Banaras.jpg",
  "https://www.holidify.com/images/cmsuploads/compressed/Trimbakeshwar_Temple_20190823134304.jpg"
];

const HomePage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  // ✅ LOGIN HANDLER (SESSION ENABLED)
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:8080/api/visitors/login",
        {
          email: email,
          pass: pass,
        },
        {
          withCredentials: true, // 🔴 VERY IMPORTANT
        }
      );

      // optional (UI side use)
      localStorage.setItem("user", JSON.stringify(res.data));
      localStorage.setItem("email", res.data.email);

      navigate("/Dashpage");

    } catch (err) {
      setError(err.response?.data || "Login failed");
    }
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="header">
        <img
          src="https://cdn.vectorstock.com/i/1000v/49/75/mahadev-shiva-hindu-god-vector-52554975.jpg"
          alt="Logo"
        />
        <div className="title-box">
          <h2>12 Jyotirling Darshan</h2>
          <h4>Experience the Divine Spiritual Journey</h4>
        </div>
        <div></div>
      </header>

      {/* ================= NAVBAR ================= */}
      <nav className="nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About Us</NavLink>
        <NavLink to="/temples" className={({ isActive }) => (isActive ? 'active' : '')}>Temples</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>Contact</NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>Admin</NavLink>
      </nav>

      {/* ================= MARQUEE ================= */}
      <div className="marquee">
        <marquee behavior="scroll" direction="left">
          🕉️ Welcome to 12 Jyotirling Darshan - Book your special Pooja & Darshan Online! 🕉️
        </marquee>
      </div>

      {/* ================= MAIN ================= */}
      <div className="container">

        {/* ================= SLIDER ================= */}
        <div className="slider">
          <div className="slide-track">
            {sliderImages.map((img, index) => (
              <img key={index} src={img} alt={`Slide ${index}`} />
            ))}
            {sliderImages.map((img, index) => (
              <img key={`dup-${index}`} src={img} alt={`Slide dup ${index}`} />
            ))}
          </div>
        </div>

        {/* ================= LOGIN FORM ================= */}
        <div className="right-form">
          <h3>Login</h3>

          {error && (
            <p style={{ color: "red", textAlign: "center" }}>{error}</p>
          )}

          <form onSubmit={handleLogin}>
            <label>Email ID</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label style={{ marginTop: "15px" }}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
            />

            <button type="submit" style={{ marginTop: "20px" }}>
              Login
            </button>
          </form>

          <Link to="/register" className="register-link">
            New User? Register Here
          </Link>
        </div>
      </div>

      {/* ================= UPDATES ================= */}
      <div className="updates-box">
        <h3>🔔 Latest Updates</h3>
        <ul className="updates-list">
          <li>Special Mahashivratri Pooja booking started.</li>
          <li>Live Darshan timing updated: 6 AM - 9 PM.</li>
          <li>New accommodation facilities added at Kedarnath.</li>
          <li>Online donation portal is now live.</li>
        </ul>
      </div>
    </>
  );
};

export default HomePage;
