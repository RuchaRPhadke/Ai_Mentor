import express from "express";
import {
  getCourseCommunityStats,
  getCourseDiscussions,
  getGlobalDiscussions,
  createCommunityPost,
  editCommunityPost,
  deleteCommunityPost,
  likeCommunityPost,
  dislikeCommunityPost,
  replyCommunityPost,
  getAllCoursePosts,
  reportContent,
  getReports,
  moderateReport,
  unhideContent,
  editReply,
  deleteReply,
} from "../controllers/communityController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import {
  createPostSchema,
  editPostSchema,
  replySchema,
  editReplySchema,
  reportContentSchema,
  moderateReportSchema,
  communityPostParamsSchema,
  communityCourseParamsSchema,
  communityReportParamsSchema,
  communityReplyParamsSchema,
} from "../schemas/communitySchema.js";

const router = express.Router();

/* =======================
   REPORTS / MODERATION (must be before /:id routes)
======================= */
router.get("/reports", protect, admin, getReports);

router.put(
  "/reports/:reportId",
  protect,
  admin,
  validate(communityReportParamsSchema, "params"),
  validate(moderateReportSchema),
  moderateReport
);

/* =======================
   COURSE COMMUNITY
======================= */
// List courses with post counts
router.get("/courses", protect, getCourseCommunityStats);

// Get all course-type posts (for the 2-column grid)
router.get("/course-posts", protect, getAllCoursePosts);

// Get posts for a specific course
router.get(
  "/course/:courseId",
  protect,
  validate(communityCourseParamsSchema, "params"),
  getCourseDiscussions
);

/* =======================
   GLOBAL COMMUNITY
======================= */
router.get("/global", protect, getGlobalDiscussions);

router.post("/", protect, validate(createPostSchema), createCommunityPost);

router.put(
  "/:id",
  protect,
  validate(communityPostParamsSchema, "params"),
  validate(editPostSchema),
  editCommunityPost
);

router.delete(
  "/:id",
  protect,
  validate(communityPostParamsSchema, "params"),
  deleteCommunityPost
);

router.put(
  "/:id/like",
  protect,
  validate(communityPostParamsSchema, "params"),
  likeCommunityPost
);

router.put(
  "/:id/dislike",
  protect,
  validate(communityPostParamsSchema, "params"),
  dislikeCommunityPost
);

router.post(
  "/:id/reply",
  protect,
  validate(communityPostParamsSchema, "params"),
  validate(replySchema),
  replyCommunityPost
);

router.put(
  "/:id/reply/:replyId",
  protect,
  validate(communityReplyParamsSchema, "params"),
  validate(editReplySchema),
  editReply
);

router.delete(
  "/:id/reply/:replyId",
  protect,
  validate(communityReplyParamsSchema, "params"),
  deleteReply
);

router.put(
  "/:id/unhide",
  protect,
  admin,
  validate(communityPostParamsSchema, "params"),
  unhideContent
);

router.post(
  "/:id/report",
  protect,
  validate(communityPostParamsSchema, "params"),
  validate(reportContentSchema),
  reportContent
);

export default router;
