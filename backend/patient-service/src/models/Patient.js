import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  address: { type: String },
  contactNumber: { type: String },
  medicalHistory: { type: [String], default: [] }
});

export default mongoose.model("Patient", patientSchema);
