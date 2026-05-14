require("dotenv").config();

const { test, expect } = require("@playwright/test");

const BASE_URL = "https://integration.api.scalapay.com/v2";

// 200 - Positive scenario: validate successful payment response
test("GET payment - 200 - Charged order", async ({ request }) => {
  // Send GET request with valid token and authentication
  const response = await request.get(
    `${BASE_URL}/payments/${process.env.PAYMENT_TOKEN}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.API_TOKEN}`,
        Accept: "application/json",
      },
    }
  );

  // Validate status code
  expect(response.status()).toBe(200);

  // Parse response body
  const body = await response.json();

  // Validate response fields
  expect(body.status).toBe("charged");
  expect(body.captureStatus).toBe("captured");
  expect(body.totalAmount.amount).toBe(113.56);
  expect(body.totalAmount.currency).toBe("EUR");
});

// 401 - Negative scenario: unauthorized access - invalid api token
test("GET payment - 401 - Unauthorized", async ({ request }) => {
  // Send GET request with invalid api token
  const response = await request.get(
    `${BASE_URL}/payments/${process.env.PAYMENT_TOKEN}`,
    {
      headers: {
        Authorization: "Bearer INVALID_TOKEN",
      },
    }
  );

  // Validate status code
  expect(response.status()).toBe(401);
});

// 422 - Negative scenario: unprocessable entity - invalid payment token
test("GET payment - 422 - Unprocessable entity", async ({ request }) => {
  // Send GET request with invalid payment token
  const response = await request.get(`${BASE_URL}/payments/null`, {
    headers: {
      Authorization: `Bearer ${process.env.API_TOKEN}`,
      Accept: "application/json",
    },
  });

  // Validate status code
  expect(response.status()).toBe(422);

  // Parse response body
  const body = await response.json();

  // Validate response fields
  expect(body.errorCode).toBe("invalid_token");
  expect(body.message).toBe("Order null not found");
  expect(body.httpStatusCode).toBe(422);
});
