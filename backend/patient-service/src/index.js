import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import patientRoutes from "./routes/patientRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/patients", patientRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4002;
const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo-patient:27017/patientdb";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Patient DB connected");
    app.listen(PORT, () => console.log(`Patient service running on port ${PORT}`));
  })
  .catch((err) => console.error(err));
