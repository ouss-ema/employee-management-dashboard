import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { listEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee, stats } from "../controllers/employeeController.js";

const router = Router();
router.use(protect);
router.get("/stats", stats);
router.get("/", listEmployees);
router.get("/:id", getEmployee);
router.post("/", createEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);
export default router;