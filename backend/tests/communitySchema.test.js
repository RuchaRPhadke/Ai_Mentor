import { test } from "node:test";
import assert from "node:assert/strict";

import {
  communityPostParamsSchema,
  communityCourseParamsSchema,
  communityReportParamsSchema,
  communityReplyParamsSchema,
} from "../schemas/communitySchema.js";

test("valid community post UUID is accepted", () => {
  const result = communityPostParamsSchema.safeParse({
    id: "550e8400-e29b-41d4-a716-446655440000",
  });

  assert.equal(result.success, true);
});

test("invalid community post UUID is rejected", () => {
  const result = communityPostParamsSchema.safeParse({
    id: "invalid-id",
  });

  assert.equal(result.success, false);
});

test("valid course ID is accepted and transformed", () => {
  const result = communityCourseParamsSchema.safeParse({
    courseId: "12",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.courseId, 12);
});

test("invalid course IDs are rejected", () => {
  for (const courseId of ["0", "-1", "abc", "1.5"]) {
    const result = communityCourseParamsSchema.safeParse({ courseId });
    assert.equal(result.success, false);
  }
});

test("valid report UUID is accepted", () => {
  const result = communityReportParamsSchema.safeParse({
    reportId: "550e8400-e29b-41d4-a716-446655440000",
  });

  assert.equal(result.success, true);
});

test("invalid report UUID is rejected", () => {
  const result = communityReportParamsSchema.safeParse({
    reportId: "invalid-id",
  });

  assert.equal(result.success, false);
});

test("valid post and reply UUIDs are accepted", () => {
  const result = communityReplyParamsSchema.safeParse({
    id: "550e8400-e29b-41d4-a716-446655440000",
    replyId: "123e4567-e89b-42d3-a456-426614174000",
  });

  assert.equal(result.success, true);
});

test("invalid reply UUID is rejected", () => {
  const result = communityReplyParamsSchema.safeParse({
    id: "550e8400-e29b-41d4-a716-446655440000",
    replyId: "invalid-reply",
  });

  assert.equal(result.success, false);
});