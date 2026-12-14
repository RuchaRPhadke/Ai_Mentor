
import express from "express";
import {
  submitFeedback,
  getCourseFeedback,
  getMyFeedback,
  deleteFeedback,
} from "../controllers/feedbackController.js";
import { protect } from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import {
  submitFeedbackSchema,
  courseIdParamsSchema,
} from "../schemas/feedbackSchema.js";

const router = express.Router({ mergeParams: true });

// GET all reviews for a course (public)
router
  .route("/")
  .get(validate(courseIdParamsSchema, "params"), getCourseFeedback);

// GET current user's review (protected)
router
  .route("/my")
  .get(protect, validate(courseIdParamsSchema, "params"), getMyFeedback);

// POST / PUT — submit or update review (protected)
router.route("/").post(
  protect,
  validate(courseIdParamsSchema, "params"),
  validate(submitFeedbackSchema),
  submitFeedback,
);

// DELETE own review (protected)
router
  .route("/")
  .delete(protect, validate(courseIdParamsSchema, "params"), deleteFeedback);

export default router;
