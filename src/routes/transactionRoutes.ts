import express from "express";
import {
  addTransaction,
  getTransactions,
  getSummary,
  updateTransaction,
  deleteTransaction,
  getAnalytics,
} from "../controllers/transactionController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/", protect, authorize("admin"), addTransaction);

router.get("/", protect, authorize("admin", "analyst", "viewer"), getTransactions);

router.get("/summary", protect, authorize("admin", "analyst"), getSummary);

router.get("/analytics", protect, authorize("admin", "analyst"), getAnalytics);

router.put("/:id", protect, authorize("admin"), updateTransaction);

router.delete("/:id", protect, authorize("admin"), deleteTransaction);

export default router;