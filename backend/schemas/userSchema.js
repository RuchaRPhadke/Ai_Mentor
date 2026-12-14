import { z } from "zod";
import { passwordSchema } from "./authSchema.js";

const positiveIdSchema = z
  .union([z.string(), z.number()])
  .pipe(
    z.coerce.number()
      .int("ID must be an integer")
      .positive("ID must be positive")
      .safe("Invalid ID")
  );
export const updateProfileSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100).optional(),
  lastName: z.string().trim().min(1, "Last name is required").max(100).optional(),
  email: z.string().trim().email("Invalid email format").max(255).optional(),
  bio: z.string().trim().max(500, "Bio must be at most 500 characters").optional(),
});

export const completeProfileSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100).optional(),
  lastName: z.string().trim().min(1, "Last name is required").max(100).optional(),
  password: passwordSchema.optional(),
  bio: z.string().trim().max(500, "Bio must be at most 500 characters").optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: passwordSchema,
});
export const purchaseCourseSchema = z.object({
  courseId: positiveIdSchema,
  courseTitle: z.string().min(1, "Course title is required"),
});

export const courseProgressSchema = z.object({
  courseId: positiveIdSchema,

  lessonData: z.object({
    lessonId: positiveIdSchema,
    data: z.record(z.string(), z.unknown()),
  }).optional(),

  currentLesson: z.object({
    lessonId: positiveIdSchema,
    moduleTitle: z.string().max(255).optional(),
  }).optional(),

  completedLesson: z.object({
    lessonId: positiveIdSchema,
  }).optional(),
});
export const updateSettingsSchema = z.object({
  notifications: z.object({
    email: z.boolean().optional(),
    push: z.boolean().optional(),
  }).optional(),
  security: z.object({
    twoFactor: z.boolean().optional(),
  }).optional(),
  appearance: z.object({
    theme: z.enum(["light", "dark", "system"]).optional(),
  }).optional(),
});


export const removeCourseSchema = z.object({
  courseId: positiveIdSchema,
});
