import express from "express";
import {
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";
import protect from "../middleware/protect.js";

const router = express.Router();

router.get("/get-user", protect, getUser);
router.patch("/update-user", protect, updateUser);
router.delete("/delete-user", protect, deleteUser);

export default router;
