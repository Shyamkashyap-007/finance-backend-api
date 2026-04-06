import express from "express";
import { getAllUsers, updateUser } from "../controllers/userController";
import { protect } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";
const router = express.Router();

// Only admin can access
router.get("/", protect, authorizeRoles("admin"), getAllUsers);

router.patch("/:id", protect, authorizeRoles("admin"), updateUser);

export default router;