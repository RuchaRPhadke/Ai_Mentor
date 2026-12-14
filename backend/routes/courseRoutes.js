
import express from "express";

import {
  getCourses,
  getCourseById,
  getCourseLearningData,
  getStatsCards,
  getMyCourses,
  addCourse,
  deleteCourse,
  updateLessonVideo,
  addSubtopics,
  addLessons,
  addModules,
  generateCourseSyllabusWithAI,
} from "../controllers/courseController.js";

import { protect, admin } from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";

import {
  addCourseSchema,
  addModulesSchema,
  addLessonsSchema,
  updateLessonVideoSchema,
  addSubtopicsSchema,
  courseIdParamsSchema,
  courseOnlyParamsSchema,
  courseModuleParamsSchema,
  courseLessonParamsSchema,
} from "../schemas/courseSchema.js";

import feedbackRoutes from "./feedbackRoutes.js";

const router = express.Router();

// PUBLIC
router.route("/").get(getCourses);

// PROTECTED
router.route("/my-courses").get(protect, getMyCourses);
router.route("/stats/cards").get(protect, getStatsCards);

// COURSE LEARNING
router
  .route("/:id/learning")
  .get(protect, validate(courseIdParamsSchema, "params"), getCourseLearningData);

// DYNAMIC
router
  .route("/:id")
  .get(validate(courseIdParamsSchema, "params"), getCourseById);

// ADMIN
router
  .route("/")
  .post(protect, admin, validate(addCourseSchema), addCourse);

router
  .route("/:id")
  .delete(protect, admin, validate(courseIdParamsSchema, "params"), deleteCourse);

router
  .route("/:id/generate-syllabus")
  .post(protect, admin, validate(courseIdParamsSchema, "params"), generateCourseSyllabusWithAI);

router
  .route("/:courseId/modules")
  .post(protect, admin, validate(courseOnlyParamsSchema, "params"), validate(addModulesSchema), addModules);

router
  .route("/:courseId/modules/:moduleId/lessons")
  .post(protect, admin, validate(courseModuleParamsSchema, "params"), validate(addLessonsSchema), addLessons);

router
  .route("/:courseId/lessons/:lessonId/video")
  .put(protect, admin, validate(courseLessonParamsSchema, "params"), validate(updateLessonVideoSchema), updateLessonVideo);

router
  .route("/:courseId/subtopics")
  .post(protect, admin, validate(courseOnlyParamsSchema, "params"), validate(addSubtopicsSchema), addSubtopics);

// FEEDBACK
router.use("/:courseId/feedback", feedbackRoutes);

export default router;
