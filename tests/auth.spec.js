import { test, expect } from "@playwright/test";
import { GenerateToken } from "../utls/tokenManager";
import { AuthFunction } from "../services/authServices";
import { invalidPassword } from "../payload/invalidPayload";
import { AuthPayload } from "../payload/authPayload";

// test("Create token", async ({ request }) => {
//   const token = await GenerateToken(request);
//   expect(token).toBeTruthy();
// });

test("Valid Login", async ({ request }) => {
  const response = await AuthFunction(request, AuthPayload);

  expect(response.status()).toBe(200);

  const body = await response.json();
  // console.log(body);
  expect(body.token).toBeTruthy();
});

test("Invalid Password", async ({ request }) => {
  const response = await AuthFunction(request, invalidPassword);

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.reason).toBe("Bad credentials");
});
