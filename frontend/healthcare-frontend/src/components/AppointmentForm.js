import React, { useState } from "react";
import { appointmentAPI } from "../services/api";

function AppointmentForm() {
  const [patientId, setPatientId] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await appointmentAPI.post("/", { patientId, date });
    alert("Appointment booked successfully");
  };

  return (
    <div>
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Patient ID"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">Book</button>
      </form>
    </div>
  );
}

export default AppointmentForm;
