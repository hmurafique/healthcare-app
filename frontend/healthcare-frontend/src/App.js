import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PatientForm from "./components/PatientForm";
import AppointmentForm from "./components/AppointmentForm";
import NotificationForm from "./components/NotificationForm";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>🏥 Hospital Management</h1>
        <nav>
          <Link to="/patients">Patients</Link> |{" "}
          <Link to="/appointments">Appointments</Link> |{" "}
          <Link to="/notifications">Notifications</Link>
        </nav>

        <Routes>
          <Route path="/patients" element={<PatientForm />} />
          <Route path="/appointments" element={<AppointmentForm />} />
          <Route path="/notifications" element={<NotificationForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
