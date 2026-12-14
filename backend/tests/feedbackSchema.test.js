
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  submitFeedbackSchema,
  courseIdParamsSchema,
} from "../schemas/feedbackSchema.js";

test("accepts valid feedback", () => {
  const result = submitFeedbackSchema.safeParse({
    rating: 5,
    review: "Excellent course!",
  });

  assert.equal(result.success, true);
});

test("rejects missing rating", () => {
  const result = submitFeedbackSchema.safeParse({
    review: "Good course",
  });

  assert.equal(result.success, false);
});

test("rejects rating outside the 1 to 5 range", () => {
  for (const rating of [0, 6, -1]) {
    const result = submitFeedbackSchema.safeParse({
      rating,
      review: "Good course",
    });

    assert.equal(result.success, false);
  }
});

test("rejects decimal rating", () => {
  const result = submitFeedbackSchema.safeParse({
    rating: 4.5,
    review: "Good course",
  });

  assert.equal(result.success, false);
});

test("rejects non-string review", () => {
  const result = submitFeedbackSchema.safeParse({
    rating: 4,
    review: 123,
  });

  assert.equal(result.success, false);
});

test("accepts and transforms a valid course ID", () => {
  const result = courseIdParamsSchema.safeParse({
    courseId: "25",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.courseId, 25);
});

test("rejects invalid course IDs", () => {
  for (const courseId of ["0", "-1", "abc", "2.5", ""]) {
    const result = courseIdParamsSchema.safeParse({ courseId });

    assert.equal(result.success, false);
  }
});
