
import { test } from "node:test";
import assert from "node:assert/strict";
import { createReportSchema } from "../schemas/reportSchema.js";

test("accepts a valid report", () => {
  const result = createReportSchema.safeParse({
    reportType: "Technical Issue",
    description: "Unable to access my course.",
    email: "user@example.com",
  });

  assert.equal(result.success, true);
});

test("rejects a report with missing required fields", () => {
  const result = createReportSchema.safeParse({});

  assert.equal(result.success, false);

  const paths = result.error.issues.map((issue) => issue.path[0]);

  assert.ok(paths.includes("reportType"));
  assert.ok(paths.includes("description"));
});

test("rejects an invalid email", () => {
  const result = createReportSchema.safeParse({
    reportType: "Technical Issue",
    description: "Unable to access my course.",
    email: "invalid-email",
  });

  assert.equal(result.success, false);
});

test("rejects oversized report fields", () => {
  const result = createReportSchema.safeParse({
    reportType: "A".repeat(256),
    description: "Unable to access my course.",
  });

  assert.equal(result.success, false);
});
