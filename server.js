import express from "express";
import "dotenv/config";
import "./services/mailService.js";
import cors from "cors";
import connectDB from "./Config/dbConnect.js";

import certificateRouter from "./Routes/certificateRoutes.js";
import contactRouter from "./Routes/contactRoutes.js";
import educationRouter from "./Routes/educationRoutes.js";
import experienceRouter from "./Routes/experienceRoutes.js";
import profileRouter from "./Routes/profileRoutes.js";
import projectRouter from "./Routes/projectRoutes.js";
import skillRouter from "./Routes/skillRoutes.js";

import { errorHandler } from "./middlewares/errorMiddleware.js";

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Server is Running");
});

app.use("/api/certificates", certificateRouter);
app.use("/api/contacts", contactRouter);
app.use("/api/education", educationRouter);
app.use("/api/experiences", experienceRouter);
app.use("/api/profile", profileRouter);
app.use("/api/projects", projectRouter);
app.use("/api/skills", skillRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
