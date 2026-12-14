
import { test } from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";
import validate from "../middleware/validate.js";

const invoke = (schema, body) => {
  const result = { statusCode: 200, payload: undefined, nextCalls: 0 };
  const req = { body };

  const res = {
    status(code) {
      result.statusCode = code;
      return this;
    },
    json(payload) {
      result.payload = payload;
      return this;
    },
  };

  return {
    result,
    req,
    run: () =>
      validate(schema)(req, res, () => {
        result.nextCalls += 1;
      }),
  };
};

test("validate calls next exactly once for a valid body", () => {
  const { result, run } = invoke(
    z.object({ name: z.string().min(2) }),
    { name: "Neeraj" },
  );

  run();

  assert.equal(result.nextCalls, 1);
  assert.equal(result.payload, undefined);
});

test("validate returns normalized nested field errors", () => {
  const { result, run } = invoke(
    z.object({
      profile: z.object({ email: z.string().email() }),
    }),
    { profile: { email: "invalid" } },
  );

  run();

  assert.equal(result.statusCode, 400);
  assert.equal(result.nextCalls, 0);
  assert.equal(result.payload.message, "Validation failed");
  assert.equal(result.payload.errors[0].path, "profile.email");
});

test("validate returns a safe error when no schema is provided", () => {
  const { result, run } = invoke(undefined, {});

  run();

  assert.equal(result.statusCode, 500);
  assert.deepEqual(result.payload, {
    message: "Internal Server Error",
  });
});

test("validate safely handles unexpected schema exceptions", () => {
  const { result, run } = invoke(
    {
      safeParse() {
        throw new Error("schema exploded");
      },
    },
    {},
  );

  run();

  assert.equal(result.statusCode, 500);
  assert.deepEqual(result.payload, {
    message: "Internal Server Error",
  });
});

test("validate applies Zod transformations to request body", () => {
  const { result, req, run } = invoke(
    z.object({
      courseId: z.string().transform(Number),
    }),
    { courseId: "25" },
  );

  run();

  assert.equal(result.nextCalls, 1);
  assert.equal(req.body.courseId, 25);
});

test("validate checks and transforms route parameters", () => {
  const result = {
    statusCode: 200,
    payload: undefined,
    nextCalls: 0,
  };

  const req = { params: { courseId: "25" } };

  const res = {
    status(code) {
      result.statusCode = code;
      return this;
    },
    json(payload) {
      result.payload = payload;
      return this;
    },
  };

  validate(
    z.object({
      courseId: z.string().regex(/^[1-9]\d*$/).transform(Number),
    }),
    "params",
  )(req, res, () => {
    result.nextCalls += 1;
  });

  assert.equal(result.nextCalls, 1);
  assert.equal(req.params.courseId, 25);
});
