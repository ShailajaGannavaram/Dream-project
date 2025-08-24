import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";  // ✅ make sure path is correct

dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // ✅ important for reading JSON

// Routes
app.use("/api/auth", authRoutes);  // ✅ this attaches /signup and /login

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
