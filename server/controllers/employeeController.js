import Employee from "../models/Employee.js";

export async function listEmployees(req, res) {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 8, 1), 100);
    const search = (req.query.search || "").trim();
    const regex = search ? new RegExp(search, "i") : null;

    const filter = regex ? {
      $or: [
        { firstName: regex }, { lastName: regex }, { email: regex },
        { department: regex }, { position: regex }
      ]
    } : {};

    const [employees, total] = await Promise.all([
      Employee.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Employee.countDocuments(filter)
    ]);

    res.json({ employees, page, pages: Math.ceil(total / limit), total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getEmployee(req, res) {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: "Invalid employee ID" });
  }
}

export async function createEmployee(req, res) {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.code === 11000 ? "Email already exists" : error.message });
  }
}

export async function updateEmployee(req, res) {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: error.code === 11000 ? "Email already exists" : error.message });
  }
}

export async function deleteEmployee(req, res) {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted" });
  } catch {
    res.status(400).json({ message: "Invalid employee ID" });
  }
}

export async function stats(req, res) {
  try {
    const [total, active, inactive, departments] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ status: "Active" }),
      Employee.countDocuments({ status: "Inactive" }),
      Employee.aggregate([{ $group: { _id: "$department", count: { $sum: 1 } } }, { $sort: { count: -1 } }])
    ]);
    res.json({ total, active, inactive, departments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}