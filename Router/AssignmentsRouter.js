import express from "express";
import { addAssignment, getAssignmentsByCourse } from "../Controller/AssignmentsController.js";
import { Protected as authMiddleware } from "../Middleware/AuthProtected.js";
import roleMiddleware from "../Middleware/RoleMiddleware.js";

const router = express.Router();

// Teacher only
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["teacher"]),
  addAssignment
);

// Get assignments for a course (students and teachers can access)
router.get("/course/:courseId", authMiddleware, getAssignmentsByCourse);

export default router;