import { test, expect } from "@playwright/test";

const BOOKER = "https://restful-booker.herokuapp.com";

test.describe("Restful Booker API", () => {
  test("creates, reads, updates, and deletes a booking", async ({ request }) => {
    const auth = await request.post(`${BOOKER}/auth`, {
      data: { username: "admin", password: "password123" },
    });
    expect(auth.ok()).toBeTruthy();
    const { token } = await auth.json();
    expect(token).toBeTruthy();

    const created = await request.post(`${BOOKER}/booking`, {
      data: {
        firstname: "Michiko",
        lastname: "Sample",
        totalprice: 120,
        depositpaid: true,
        bookingdates: { checkin: "2026-04-01", checkout: "2026-04-05" },
        additionalneeds: "Breakfast",
      },
    });
    expect(created.status()).toBe(200);
    const createdBody = await created.json();
    const bookingId = createdBody.bookingid;
    expect(createdBody.booking.firstname).toBe("Michiko");

    const fetched = await request.get(`${BOOKER}/booking/${bookingId}`);
    expect(fetched.ok()).toBeTruthy();
    expect((await fetched.json()).lastname).toBe("Sample");

    const updated = await request.put(`${BOOKER}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
      data: {
        firstname: "Michiko",
        lastname: "Updated",
        totalprice: 150,
        depositpaid: false,
        bookingdates: { checkin: "2026-04-02", checkout: "2026-04-06" },
        additionalneeds: "Lunch",
      },
    });
    expect(updated.ok()).toBeTruthy();
    expect((await updated.json()).lastname).toBe("Updated");

    const deleted = await request.delete(`${BOOKER}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(deleted.status()).toBe(201);

    const missing = await request.get(`${BOOKER}/booking/${bookingId}`);
    expect(missing.status()).toBe(404);
  });

  test("lists booking ids", async ({ request }) => {
    const response = await request.get(`${BOOKER}/booking`);
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty("bookingid");
  });
});
