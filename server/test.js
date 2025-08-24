import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/user.js";

dotenv.config();

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    const hashedPassword = await bcrypt.hash("245122737149", 10);

    const newUser = new User({
      name: "Shailaja",
      rollNumber: "245122737149",
      branch: "IT",
      graduationYear: 2026,
      password: hashedPassword,
      channel: "2026-IT"
    });

    const savedUser = await newUser.save();
    console.log("✅ User created:", savedUser);

    const foundUser = await User.findOne({ rollNumber: "245122737149" });
    console.log("🔍 Found user:", foundUser);

    await mongoose.connection.close();
    console.log("🔒 MongoDB connection closed");
  } catch (err) {
    console.error("❌ Error:", err);
  }
};

run();
