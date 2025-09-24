import axios from "axios";

// Update base URLs according to backend services
const patientAPI = axios.create({ baseURL: "http://localhost:4001/api/patients" });
const appointmentAPI = axios.create({ baseURL: "http://localhost:4002/api/appointments" });
const notificationAPI = axios.create({ baseURL: "http://localhost:4004/api/notifications" });

export { patientAPI, appointmentAPI, notificationAPI };
