import { test } from "node:test";
import assert from "node:assert/strict";
import { add, divide, multiply } from "../src/math.js";
test("add", () => assert.equal(add(2, 3), 5));
test("divide", () => assert.equal(divide(6, 3), 2));
test("divide by zero throws", () => assert.throws(() => divide(1, 0)));
test("multiply", () => assert.equal(multiply(4, 5), 20));
