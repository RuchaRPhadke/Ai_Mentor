
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  courseIdParamsSchema,
  courseModuleParamsSchema,
  courseLessonParamsSchema,
} from "../schemas/courseSchema.js";

test("accepts and transforms a valid course ID", () => {
  const result = courseIdParamsSchema.safeParse({ id: "12" });

  assert.equal(result.success, true);
  assert.equal(result.data.id, 12);
});

test("rejects invalid course IDs", () => {
  for (const id of ["0", "-1", "abc", "2.5", "", "99999999999999999999"]) {
    assert.equal(courseIdParamsSchema.safeParse({ id }).success, false);
  }
});

test("accepts and transforms valid course and module IDs", () => {
  const result = courseModuleParamsSchema.safeParse({
    courseId: "10",
    moduleId: "20",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.courseId, 10);
  assert.equal(result.data.moduleId, 20);
});

test("rejects invalid module IDs", () => {
  const result = courseModuleParamsSchema.safeParse({
    courseId: "10",
    moduleId: "abc",
  });

  assert.equal(result.success, false);
});

test("accepts and transforms valid course and lesson IDs", () => {
  const result = courseLessonParamsSchema.safeParse({
    courseId: "10",
    lessonId: "30",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.courseId, 10);
  assert.equal(result.data.lessonId, 30);
});

test("rejects invalid lesson IDs", () => {
  const result = courseLessonParamsSchema.safeParse({
    courseId: "10",
    lessonId: "-5",
  });

  assert.equal(result.success, false);
});
