import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./TicketBooking.css";
import axios from "axios";

const TicketBooking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { temple } = location.state || {};

    const [date, setDate] = useState("");
    const [slot, setSlot] = useState("");

    const [malePilgrims, setMalePilgrims] = useState([]);
    const [femalePilgrims, setFemalePilgrims] = useState([]);
    const [childPilgrims, setChildPilgrims] = useState([]);

    const [availableSlots, setAvailableSlots] = useState([]);
    const [loadingSlots, setLoadingSlots] = useState(false);

    const idTypes = ["Adhar", "Pan", "Passbook", "Driving", "Ration card", "Voter iD"];

    const createPilgrim = (gender) => ({
        name: "",
        age: "",
        gender,
        idType: "Adhar",
        idNumber: ""
    });

    const maleCount = malePilgrims.length;
    const femaleCount = femalePilgrims.length;
    const childCount = childPilgrims.length;
    const totalPersons = maleCount + femaleCount + childCount;
    const totalCost = totalPersons * 200;


    useEffect(() => {
        if (!date || !temple?.name) return;

        setLoadingSlots(true);
        setSlot("");
        setAvailableSlots([]);

        axios.get("http://localhost:8080/api/visitors/available-slots", {
            params: { temple: temple.name, date }
        })
            .then(res => setAvailableSlots(res.data || []))
            .catch(() => setAvailableSlots([]))
            .finally(() => setLoadingSlots(false));

    }, [date, temple]);


    useEffect(() => {
        if (!slot) return;

        const selectedSlot = availableSlots.find(s => s.id === Number(slot));
        if (!selectedSlot) return;

        const remaining = selectedSlot.capacity - selectedSlot.bookedSeats;
        if (remaining < totalPersons) {
            setSlot("");
        }
    }, [totalPersons, slot, availableSlots]);

    const isSlotDisabled = (s) => {
        if (totalPersons === 0) return true;
        return (s.capacity - s.bookedSeats) < totalPersons;
    };

    const handleCountChange = (type, operation) => {
        if (operation === "increment") {
            if (totalPersons >= 6) return;

            if (type === "male") setMalePilgrims([...malePilgrims, createPilgrim("Male")]);
            if (type === "female") setFemalePilgrims([...femalePilgrims, createPilgrim("Female")]);
            if (type === "child") setChildPilgrims([...childPilgrims, createPilgrim("Child")]);
        } else {
            if (type === "male") setMalePilgrims(malePilgrims.slice(0, -1));
            if (type === "female") setFemalePilgrims(femalePilgrims.slice(0, -1));
            if (type === "child") setChildPilgrims(childPilgrims.slice(0, -1));
        }
    };

    const handlePilgrimChange = (type, index, field, value) => {
        const map = {
            male: [malePilgrims, setMalePilgrims],
            female: [femalePilgrims, setFemalePilgrims],
            child: [childPilgrims, setChildPilgrims]
        };

        const [list, setter] = map[type];
        const updated = [...list];
        updated[index][field] = field === "age" ? Number(value) : value;
        setter(updated);
    };


    const handleBook = async () => {
        if (!temple || !date || !slot || totalPersons === 0) {
            alert("Please complete all booking details");
            return;
        }

        const selectedSlot = availableSlots.find(s => s.id === Number(slot));
        if (!selectedSlot) {
            alert("Invalid slot selected");
            return;
        }

        const remaining = selectedSlot.capacity - selectedSlot.bookedSeats;
        if (remaining < totalPersons) {
            alert("Seats not available");
            return;
        }

        const pilgrims = [...malePilgrims, ...femalePilgrims, ...childPilgrims];
        for (const p of pilgrims) {
            if (!p.name || !p.age || !p.idNumber) {
                alert("Please fill all pilgrim details");
                return;
            }
        }

        try {
            await axios.post(
                `http://localhost:8080/api/passes/book-slot/${slot}?totalPersons=${totalPersons}`
            );

            navigate("/PaymentPage", {
                state: {
                    bookingData: {
                        templeName: temple.name,
                        date,
                        slot: selectedSlot.slotTime,
                        totalPersons,
                        totalCost,
                        pilgrims
                    }
                }
            });
        } catch (err) {
            console.error(err);
            alert("Booking failed");
        }
    };

    if (!temple) return <h2>No temple selected</h2>;


    return (
        <div className="ticket-booking-page">
            <div className="booking-card">
                <div className="card-header">
                    <button className="back-nav-btn" onClick={() => navigate(-1)}>&larr; Back</button>
                    <h1>Darshan Booking</h1>
                    <p className="temple-name">{temple.name}</p>
                </div>

                <div className="scrollable-content">
                    <div className="form-section">
                        <h3>1. Select Date & Slot</h3>
                        <div className="row">
                            <div className="input-group">
                                <label>Date of Darshan</label>
                                <input
                                    type="date"
                                    value={date}
                                    min={new Date().toISOString().split("T")[0]}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>

                            <div className="input-group">
                                <label>Select Time Slot</label>
                                <select value={slot} onChange={(e) => setSlot(e.target.value)}>
                                    <option value="">-- Select Slot --</option>
                                    {loadingSlots && <option>Loading slots...</option>}
                                    {!loadingSlots && availableSlots.length === 0 && (
                                        <option>No slots available</option>
                                    )}
                                    {availableSlots.map(s => (
                                        <option key={s.id} value={s.id} disabled={isSlotDisabled(s)}>
                                            {s.slotTime} ({s.capacity - s.bookedSeats} seats left)
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>2. Add Pilgrims</h3>
                        <div className="persons-grid">
                            {["male", "female", "child"].map(type => (
                                <div key={type} className="person-counter">
                                    <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                                    <div className="counter-controls">
                                        <button onClick={() => handleCountChange(type, "decrement")}>-</button>
                                        <span>
                                            {type === "male" ? maleCount : type === "female" ? femaleCount : childCount}
                                        </span>
                                        <button onClick={() => handleCountChange(type, "increment")}>+</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {totalPersons > 0 && (
                        <div className="form-section">
                            <h3>3. Pilgrim Details</h3>
                            {[...malePilgrims, ...femalePilgrims, ...childPilgrims].map((p, i) => (
                                <div key={i} className="pilgrim-form-item">
                                    <h4>{p.gender} Pilgrim</h4>
                                    <div className="row">
                                        <div className="input-group">
                                            <label>Full Name</label>
                                            <input
                                                value={p.name}
                                                onChange={(e) => handlePilgrimChange(p.gender.toLowerCase(), i, "name", e.target.value)}
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label>Age</label>
                                            <input
                                                type="number"
                                                value={p.age}
                                                onChange={(e) => handlePilgrimChange(p.gender.toLowerCase(), i, "age", e.target.value)}
                                            />
                                        </div>

                                        <div className="input-group">
                                            <label>Identify Type</label>
                                            <select
                                                value={p.idType}
                                                onChange={(e) => handlePilgrimChange(p.gender.toLowerCase(), i, "idType", e.target.value)}
                                            >
                                                {idTypes.map(type => <option key={type} value={type}>{type}</option>)}
                                            </select>
                                        </div>

                                        <div className="input-group">
                                            <label>Identification Number</label>
                                            <input
                                                placeholder="Enter ID Number"
                                                value={p.idNumber}
                                                onChange={(e) => handlePilgrimChange(p.gender.toLowerCase(), i, "idNumber", e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="card-footer">
                    <div className="cost-summary">
                        <p><span>Total Persons:</span> <strong>{totalPersons}</strong></p>
                        <p><span>Cost per person:</span> <strong>₹200</strong></p>
                        <p className="total-cost"><span>Total Payable:</span> ₹{totalCost}</p>
                    </div>
                    <div style={{ display: "flex", gap: "10px", flexDirection: "column", flex: 1 }}>
                        <button className="proceed-btn" onClick={handleBook}>Proceed to Pay</button>
                        <button className="cancel-btn" onClick={() => navigate(-1)}>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TicketBooking;

