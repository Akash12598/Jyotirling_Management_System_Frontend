
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Homepage.css"; 

const Admin = () => {
    const navigate = useNavigate();

    
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    
    const handleLogin = async () => {
        if (!email || !pass) {
            alert("Please enter email and password");
            return;
        }

        try {
            const res = await axios.post(
                "http://localhost:8080/api/Admin/Adminlogin",
                {
                    email: email,
                    pass: pass,

                },
                { withCredentials: true } 
            );
            localStorage.setItem("firstname", res.data);


            
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("user", JSON.stringify(res.data));

            alert("Login Successful ✅");
            navigate("/AdminDash");

        } catch (error) {
            
            alert("Invalid email or password ❌");
        }
    };

    return (
        <div className="container" style={{ justifyContent: 'center' }}>
            {}
            <div className="right-form" style={{ maxWidth: '400px', flex: 'none', height: 'auto' }}>
                <h3>Admin Login</h3>

                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                />

                <br />

                <button onClick={handleLogin}>Login</button>

                <br />
                
            </div>
        </div>
    );
};

export default Admin;

