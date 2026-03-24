import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./SlotList.css";

const ManageSlots = () => {
  const navigate = useNavigate();
  const [slots, setSlots] = useState([]);

  
  const loadSlots = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/Admin/all-slots"
      );
      setSlots(res.data);
    } catch (err) {
      console.error("Error loading slots", err);
    }
  };

  
  useEffect(() => {
    loadSlots();
    const interval = setInterval(loadSlots, 5000);
    return () => clearInterval(interval);
  }, []);

  
  const disableSlot = async (id) => {
    try {
      await axios.put(
        `http://localhost:8080/api/Admin/disable-slot/${id}`
      );
      alert("Slot disabled successfully");
      loadSlots();
    } catch {
      alert("Error disabling slot");
    }
  };

  
  const enableSlot = async (id) => {
    try {
      await axios.put(
        `http://localhost:8080/api/Admin/enable-slot/${id}`
      );
      alert("Slot enabled successfully");
      loadSlots();
    } catch {
      alert("Error enabling slot");
    }
  };

  
  const deleteSlot = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8080/api/Admin/delete-slot/${id}`
      );
      alert("Slot deleted");
      loadSlots();
    } catch (err) {
      alert(err.response?.data || "Error deleting slot");
    }
  };

  return (
    <div className="slot-list-container">
      <button className="back-btn" onClick={() => navigate("/AdminDash")}>
        &larr; Back to Dashboard
      </button>
      <h2>Manage Slots</h2>

      {slots.length === 0 ? (
        <p className="no-slots-message">No slots available</p>
      ) : (
        <table className="slots-table">
          <thead>
            <tr>
              <th>Temple</th>
              <th>Date</th>
              <th>Time</th>
              <th>Capacity</th>
              <th>Booked</th>
              <th>Remaining</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {slots.map((slot) => {
              const remainingSeats =
                slot.capacity - slot.bookedSeats;

              return (
                <tr key={slot.id}>
                  <td>{slot.templeName}</td>
                  <td>{slot.date}</td>
                  <td>{slot.slotTime}</td>
                  <td>{slot.capacity}</td>
                  <td>{slot.bookedSeats}</td>

                  {}
                  <td
                    style={{
                      color:
                        remainingSeats === 0 ? "red" : "green",
                      fontWeight: "bold"
                    }}
                  >
                    {remainingSeats}
                    {remainingSeats > 0 &&
                      remainingSeats <= 5 && (
                        <div
                          style={{
                            color: "orange",
                            fontSize: "12px"
                          }}
                        >
                          ⚠️ Few seats left
                        </div>
                      )}
                  </td>

                  {}
                  <td>
                    <b
                      style={{
                        color:
                          slot.status === "ACTIVE"
                            ? "green"
                            : slot.status === "DISABLED"
                              ? "orange"
                              : "red"
                      }}
                    >
                      {slot.status}
                    </b>
                  </td>

                  {}
                  <td>
                    {slot.status === "ACTIVE" &&
                      remainingSeats > 0 ? (
                      <button
                        onClick={() =>
                          disableSlot(slot.id)
                        }
                      >
                        Disable
                      </button>
                    ) : slot.status === "DISABLED" ? (
                      <button
                        onClick={() =>
                          enableSlot(slot.id)
                        }
                      >
                        Enable
                      </button>
                    ) : (
                      <button disabled>FULL</button>
                    )}

                    <button
                      onClick={() =>
                        deleteSlot(slot.id)
                      }
                      style={{ marginLeft: "8px" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageSlots;

