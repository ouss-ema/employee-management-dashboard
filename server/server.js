import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);

const port = process.env.PORT || 5000;

await connectDB();

const existing = await User.findOne({ email: "admin@example.com" });
if (!existing) {
  await User.create({
    name: "Administrator",
    email: "admin@example.com",
    password: await bcrypt.hash("Admin123!", 12)
  });
  console.log("Demo admin created: admin@example.com / Admin123!");
}

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));