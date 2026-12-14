
import { z } from "zod";

export const submitFeedbackSchema = z.object({
  rating: z.number().int().min(1).max(5),
  review: z.string().optional(),
});

export const courseIdParamsSchema = z.object({
  courseId: z.string()
    .regex(/^[1-9]\d*$/, "Invalid course ID")
    .transform(Number),
});
