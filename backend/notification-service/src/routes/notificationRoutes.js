import express from "express";
import { sendEmailNotification } from "../controllers/notificationController.js";

const router = express.Router();

router.post("/email", sendEmailNotification);

export default router;
