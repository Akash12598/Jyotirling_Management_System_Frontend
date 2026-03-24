import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminRegister.css";

const Registerpage = () => {

   const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    pass: "",
    cpass: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.pass !== formData.cpass) {
      alert("Password and Confirm Password do not match");
      return;
    }

    try {
      await axios.post(
  "http://localhost:8080/api/Admin/RegisterAdmin",
  formData
);
      alert("Registration Successful ✅");
      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Registration Failed ❌");
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="title">
          <b>REGISTRATION FORM</b>
        </div>

        <div className="content">
          <form onSubmit={handleSubmit}>
            <div className="user-details">

              <div className="input-box">
                <span className="details">First Name</span>
                <input type="text" name="firstname" placeholder="ENTER YOUR FIRST NAME" onChange={handleChange} required />
              </div>

              <div className="input-box">
                <span className="details">Last Name</span>
                <input type="text" name="lastname" onChange={handleChange} placeholder="ENTER YOUR LAST NAME" required />
              </div>

              <div className="input-box">
                <span className="details">Phone Number</span>
                <input type="text" name="phone" onChange={handleChange} placeholder="ENTER YOUR PHONE NUMBER" required />
              </div>

              

              <div className="input-box">
                <span className="details">Email</span>
                <input type="email" name="email" onChange={handleChange} placeholder="ENTER YOUR EMAIL ID" />
              </div>

             

              <div className="input-box">
                <span className="details">Password</span>
                <input type="password" name="pass" onChange={handleChange} placeholder="ENTER YOUR PASSWORD" required />
              </div>

              <div className="input-box">
                <span className="details">Confirm Password</span>
                <input type="password" name="cpass" onChange={handleChange} placeholder="ENTER YOUR CONFIRM PASSWORD" required />
              </div>
            </div>

            <div className="button">
              <input type="submit" value="Register" />
              <Link to="/admin" className="btn_Link">
                <input type="button" value="Login Here" />
              </Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Registerpage;

