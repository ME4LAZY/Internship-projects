import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig.js";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get("/appointments").then((res) => setAppointments(res.data));
  }, []);

  return (
    <div>
      <h2>Your Appointments</h2>
      {appointments.map((a) => (
        <div key={a._id}>
          <p>{a.purpose}</p>
          <small>Status: {a.status}</small>
        </div>
      ))}
    </div>
  );
}