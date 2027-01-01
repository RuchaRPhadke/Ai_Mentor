
import { after, beforeEach, test } from "node:test";
import assert from "node:assert/strict";

process.env.NODE_ENV = "test";

const { default: Notification } = await import("../models/Notification.js");
const controller = await import("../controllers/notificationController.js");

const originalFindAndCountAll = Notification.findAndCountAll;

let queryOptions;

const response = () => {
  const state = { statusCode: 200, body: undefined, headers: {} };

  return {
    state,
    res: {
      status(code) {
        state.statusCode = code;
        return this;
      },
      json(body) {
        state.body = body;
        return this;
      },
      set(name, value) {
        state.headers[name] = value;
        return this;
      },
    },
  };
};

beforeEach(() => {
  queryOptions = undefined;

  Notification.findAndCountAll = async (options) => {
    queryOptions = options;
    return {
      count: 25,
      rows: [{ id: "n1" }, { id: "n2" }],
    };
  };
});

after(() => {
  Notification.findAndCountAll = originalFindAndCountAll;
});

test("fetches all notifications for the authenticated user", async () => {
  const { state, res } = response();

  await controller.getNotifications(
    { user: { id: "u1" }, query: {} },
    res,
  );

  assert.deepEqual(queryOptions.where, { userId: "u1" });
  assert.equal(state.statusCode, 200);
  assert.equal(state.body.length, 2);
});

test("filters unread notifications", async () => {
  const { res } = response();

  await controller.getNotifications(
    { user: { id: "u1" }, query: { filter: "unread" } },
    res,
  );

  assert.deepEqual(queryOptions.where, {
    userId: "u1",
    unread: true,
  });
});

test("filters read notifications", async () => {
  const { res } = response();

  await controller.getNotifications(
    { user: { id: "u1" }, query: { filter: "read" } },
    res,
  );

  assert.deepEqual(queryOptions.where, {
    userId: "u1",
    unread: false,
  });
});

test("applies pagination and response headers", async () => {
  const { state, res } = response();

  await controller.getNotifications(
    { user: { id: "u1" }, query: { page: "2", limit: "5" } },
    res,
  );

  assert.equal(queryOptions.limit, 5);
  assert.equal(queryOptions.offset, 5);

  assert.deepEqual(state.headers, {
    "X-Total-Count": 25,
    "X-Page": 2,
    "X-Limit": 5,
    "X-Pages": 5,
  });
});

test("uses default pagination values", async () => {
  const { res } = response();

  await controller.getNotifications(
    { user: { id: "u1" }, query: {} },
    res,
  );

  assert.equal(queryOptions.limit, 10);
  assert.equal(queryOptions.offset, 0);
});

test("limits maximum page size to 50", async () => {
  const { res } = response();

  await controller.getNotifications(
    { user: { id: "u1" }, query: { limit: "100" } },
    res,
  );

  assert.equal(queryOptions.limit, 50);
});

test("rejects an invalid notification filter", async () => {
  const { state, res } = response();

  await controller.getNotifications(
    { user: { id: "u1" }, query: { filter: "deleted" } },
    res,
  );

  assert.equal(state.statusCode, 400);
  assert.equal(queryOptions, undefined);
});
