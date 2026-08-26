import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, default: "" },
  department: { type: String, required: true, trim: true },
  position: { type: String, required: true, trim: true },
  status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  hireDate: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);