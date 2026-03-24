import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AddSlot.css";


const AddSlot = () => {
  const navigate = useNavigate();
  const [templeName, setTempleName] = useState("");
  const [date, setDate] = useState("");
  const [slotTime, setSlotTime] = useState("");
  const [capacity, setCapacity] = useState("");

  const addSlot = async () => {
    if (!templeName || !date || !slotTime || !capacity) {
      alert("All fields required");
      return;
    }
    if (new Date(date) < new Date().setHours(0, 0, 0, 0)) {
      alert("Past date not allowed");
      return;
    }


    await axios.post("http://localhost:8080/api/Admin/add-slot", {
      templeName,
      date,
      slotTime,
      capacity
    });

    alert("Slot added successfully");

    setTempleName("");
    setDate("");
    setSlotTime("");
    setCapacity("");
  };

  const templesList = [
    "Somnath", "Mallikarjuna", "Mahakaleshwar", "Omkareshwar",
    "Kedarnath", "Bhimashankar", "Kashi Vishwanath", "Trimbakeshwar",
    "Vaidyanath", "Nageshwar", "Rameshwaram", "Grishneshwar"
  ];

  return (
    <div className="admin-form">
      <button className="back-btn" onClick={() => navigate("/AdminDash")}>
        &larr; Back to Dashboard
      </button>
      <h2>Add New Slot</h2>

      <select
        value={templeName}
        onChange={(e) => setTempleName(e.target.value)}
      >
        <option value="" class="Selecttemp">-- Select Temple --</option>
        {templesList.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select value={slotTime} onChange={(e) => setSlotTime(e.target.value)}>
        <option value="">-- Select Time --</option>
        <option value="6-8">6-8 AM</option>
        <option value="8-10">8-10 AM</option>
        <option value="10-12">10-12 AM</option>
      </select>


      <input
        type="number"
        placeholder="Capacity"
        value={capacity}
        onChange={(e) => setCapacity(e.target.value)}
      />

      <button onClick={addSlot}>Add Slot</button>
    </div>
  );
};

export default AddSlot;

