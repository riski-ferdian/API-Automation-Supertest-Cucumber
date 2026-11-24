import { Given, When, Then } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import AuthService from "../../src/services/AuthService.js";
import authData from "../../src/data/authData.json" with { type: "json" };

const authService = new AuthService();

Given("user has logged in and obtained a valid accessToken", async function () {
  const loginRes = await authService.login(authData.validUser);
  assert.strictEqual(
    loginRes.status,
    200,
    "Login awal untuk mengambil token gagal!",
  );
  this.accessToken = loginRes.body.accessToken;
});

When("user sends a login request with valid credentials", async function () {
  this.response = await authService.login(authData.validUser);
});

When("user sends a request to get current user profile", async function () {
  this.response = await authService.getCurrentUser(this.accessToken);
});

Then("the response status code should be {int}", function (expectedStatus) {
  assert.strictEqual(this.response.status, expectedStatus);
});

Then(
  "the response should contain username {string}",
  function (expectedUsername) {
    assert.strictEqual(this.response.body.username, expectedUsername);
  },
);

Then("the response should contain an accessToken", function () {
  assert.ok(
    this.response.body.accessToken,
    "accessToken tidak ditemukan di response body!",
  );
});
