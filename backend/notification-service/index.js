import express from "express";
import dotenv from "dotenv";
import notificationRoutes from "./src/routes/notificationRoutes.js";
import errorHandler from "./src/middleware/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/notifications", notificationRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4004;
app.listen(PORT, () => {
  console.log(`🚀 Notification Service running on port ${PORT}`);
});
