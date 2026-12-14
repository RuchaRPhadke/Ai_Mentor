
import { z } from "zod";

export const createReportSchema = z.object({
  reportType: z.string().trim().min(1, "Report type is required").max(255),
  description: z.string().trim().min(1, "Description is required"),
  subType: z.string().max(255).optional(),
  courseName: z.string().max(255).optional(),
  email: z.union([
    z.string().email("Invalid email format").max(255),
    z.literal(""),
  ]).optional(),
  phone: z.string().max(255).optional(),
});
