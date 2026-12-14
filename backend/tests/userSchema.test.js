
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  completeProfileSchema,
  updateProfileSchema,
  changePasswordSchema,
  purchaseCourseSchema,
  courseProgressSchema,
  updateSettingsSchema,
  removeCourseSchema,
} from "../schemas/userSchema.js";

// UPDATE PROFILE

test("accepts valid profile details", () => {
  const result = updateProfileSchema.safeParse({
    firstName: "Nanditha",
    lastName: "Chejarla",
    email: "test@example.com",
    bio: "Student",
  });

  assert.equal(result.success, true);
});

test("rejects invalid profile email", () => {
  const result = updateProfileSchema.safeParse({
    email: "invalid-email",
  });

  assert.equal(result.success, false);
});

// CHANGE PASSWORD

test("accepts valid password change details", () => {
  const result = changePasswordSchema.safeParse({
    currentPassword: "OldPassword123!",
    newPassword: "NewPassword123!",
  });

  assert.equal(result.success, true);
});

test("rejects missing current password", () => {
  const result = changePasswordSchema.safeParse({
    newPassword: "NewPassword123!",
  });

  assert.equal(result.success, false);
});

// PURCHASE COURSE

test("accepts a valid course purchase", () => {
  const result = purchaseCourseSchema.safeParse({
    courseId: "12",
    courseTitle: "Python Basics",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.courseId, 12);
});

test("rejects missing course title", () => {
  const result = purchaseCourseSchema.safeParse({
    courseId: "12",
  });

  assert.equal(result.success, false);
});

// COURSE PROGRESS

test("rejects invalid lesson IDs in course progress", () => {
  const invalidIds = ["abc", "0", "-1", "2.5"];

  for (const lessonId of invalidIds) {
    const result = courseProgressSchema.safeParse({
      courseId: 1,
      currentLesson: { lessonId },
    });

    assert.equal(result.success, false);
  }
});

test("rejects non-object lesson data", () => {
  const result = courseProgressSchema.safeParse({
    courseId: 1,
    lessonData: {
      lessonId: 10,
      data: "invalid",
    },
  });

  assert.equal(result.success, false);
});

test("accepts flexible object lesson data", () => {
  const result = courseProgressSchema.safeParse({
    courseId: 1,
    lessonData: {
      lessonId: 10,
      data: {
        watched: true,
        notes: "Introduction",
      },
    },
  });

  assert.equal(result.success, true);
});

// UPDATE SETTINGS

test("accepts valid settings", () => {
  const result = updateSettingsSchema.safeParse({
    notifications: {
      email: true,
      push: false,
    },
    appearance: {
      theme: "dark",
    },
  });

  assert.equal(result.success, true);
});

test("rejects an invalid theme", () => {
  const result = updateSettingsSchema.safeParse({
    appearance: {
      theme: "blue",
    },
  });

  assert.equal(result.success, false);
});

// REMOVE COURSE

test("accepts a valid course removal request", () => {
  const result = removeCourseSchema.safeParse({
    courseId: "15",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.courseId, 15);
});

test("rejects invalid course IDs in purchase requests", () => {
  for (const courseId of ["0", "-5", "abc", "2.5", "", "99999999999999999999"]) {
    assert.equal(
      purchaseCourseSchema.safeParse({
        courseId,
        courseTitle: "Python Basics",
      }).success,
      false
    );
  }
});

test("rejects invalid course IDs in removal requests", () => {
  for (const courseId of ["0", "-5", "abc", "2.5", ""]) {
    assert.equal(
      removeCourseSchema.safeParse({ courseId }).success,
      false
    );
  }
});

test("rejects invalid course IDs in progress requests", () => {
  for (const courseId of ["0", "-5", "abc", "2.5", ""]) {
    assert.equal(
      courseProgressSchema.safeParse({ courseId }).success,
      false
    );
  }
});

test("trims whitespace from profile fields", () => {
  const result = updateProfileSchema.safeParse({
    firstName: "  Nanditha  ",
    lastName: "  Chejarla  ",
    email: "  test@example.com  ",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.firstName, "Nanditha");
  assert.equal(result.data.lastName, "Chejarla");
  assert.equal(result.data.email, "test@example.com");
});

test("rejects empty or oversized profile names", () => {
  assert.equal(
    updateProfileSchema.safeParse({ firstName: "   " }).success,
    false
  );

  assert.equal(
    updateProfileSchema.safeParse({ firstName: "A".repeat(101) }).success,
    false
  );
});

test("allows an empty bio to clear the profile bio", () => {
  const result = updateProfileSchema.safeParse({
    bio: "   ",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.bio, "");
});

// COMPLETE PROFILE

test("accepts valid complete profile details", () => {
  const result = completeProfileSchema.safeParse({
    firstName: "Nanditha",
    lastName: "Chejarla",
    password: "StrongPass123!",
    bio: "Student",
  });

  assert.equal(result.success, true);
});

test("allows optional fields in complete profile", () => {
  assert.equal(completeProfileSchema.safeParse({}).success, true);
});

test("rejects an invalid complete profile password", () => {
  assert.equal(
    completeProfileSchema.safeParse({ password: "weak" }).success,
    false
  );
});

test("rejects empty complete profile names", () => {
  assert.equal(
    completeProfileSchema.safeParse({ firstName: "   " }).success,
    false
  );
});

test("rejects oversized complete profile bio", () => {
  assert.equal(
    completeProfileSchema.safeParse({ bio: "A".repeat(501) }).success,
    false
  );
});

test("trims whitespace from complete profile fields", () => {
  const result = completeProfileSchema.safeParse({
    firstName: "  Nanditha  ",
    lastName: "  Chejarla  ",
    bio: "  Student  ",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.firstName, "Nanditha");
  assert.equal(result.data.lastName, "Chejarla");
  assert.equal(result.data.bio, "Student");
});