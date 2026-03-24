import React, { useState } from "react";
import { QrReader } from "react-qr-reader";

const AdminQRScan = () => {
    const [result, setResult] = useState("");
    const [status, setStatus] = useState("");

    const handleScan = async (data) => {
        if (data) {
            setResult(data);

            try {
                const res = await fetch(
                    `http://localhost:8080/api/passes/verify/${data}`
                );
                const text = await res.text();
                setStatus(text);
            } catch (err) {
                setStatus("❌ Server error");
            }
        }
    };

    return (
        <div style={{ padding: "30px", textAlign: "center" }}>
            <h2>🛂 Scan Darshan Ticket</h2>

            <QrReader
                constraints={{ facingMode: "environment" }}
                onResult={(result, error) => {
                    if (!!result) handleScan(result?.text);
                }}
                style={{ width: "300px" }}
            />

            {result && <p><b>Ref ID:</b> {result}</p>}
            {status && <h3>{status}</h3>}
        </div>
    );
};

export default AdminQRScan;

