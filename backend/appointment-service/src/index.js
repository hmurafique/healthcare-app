import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/appointments", appointmentRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4003;
const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo-appointment:27017/appointmentdb";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Appointment DB connected");
    app.listen(PORT, () => console.log(`Appointment service running on port ${PORT}`));
  })
  .catch((err) => console.error(err));
