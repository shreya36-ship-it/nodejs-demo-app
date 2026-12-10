
const { test } = require("node:test");
const assert = require("node:assert");

const { getMessage } = require("../app");

test("Application should return a success message", () => {
    assert.strictEqual(
        getMessage(),
        "Hello! CI/CD Pipeline is Working Successfully!"
    );
});
