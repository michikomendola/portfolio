import assert from "node:assert/strict";

const BOOKER = "https://restful-booker.herokuapp.com";

describe("Restful Booker API", function () {
  it("creates, reads, updates, and deletes a booking", async function () {
    const auth = await fetch(`${BOOKER}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "password123" }),
    });
    assert.equal(auth.ok, true);
    const { token } = (await auth.json()) as { token: string };
    assert.ok(token);

    const created = await fetch(`${BOOKER}/booking`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        firstname: "Michiko",
        lastname: "Sample",
        totalprice: 120,
        depositpaid: true,
        bookingdates: { checkin: "2026-04-01", checkout: "2026-04-05" },
        additionalneeds: "Breakfast",
      }),
    });
    assert.equal(created.status, 200);
    const createdBody = (await created.json()) as {
      bookingid: number;
      booking: { firstname: string };
    };
    assert.equal(createdBody.booking.firstname, "Michiko");

    const fetched = await fetch(`${BOOKER}/booking/${createdBody.bookingid}`);
    assert.equal(fetched.ok, true);
    const fetchedBody = (await fetched.json()) as { lastname: string };
    assert.equal(fetchedBody.lastname, "Sample");

    const updated = await fetch(`${BOOKER}/booking/${createdBody.bookingid}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: `token=${token}`,
      },
      body: JSON.stringify({
        firstname: "Michiko",
        lastname: "Updated",
        totalprice: 150,
        depositpaid: false,
        bookingdates: { checkin: "2026-04-02", checkout: "2026-04-06" },
        additionalneeds: "Lunch",
      }),
    });
    assert.equal(updated.ok, true);
    const updatedBody = (await updated.json()) as { lastname: string };
    assert.equal(updatedBody.lastname, "Updated");

    const deleted = await fetch(`${BOOKER}/booking/${createdBody.bookingid}`, {
      method: "DELETE",
      headers: { Cookie: `token=${token}` },
    });
    assert.equal(deleted.status, 201);

    const missing = await fetch(`${BOOKER}/booking/${createdBody.bookingid}`);
    assert.equal(missing.status, 404);
  });

  it("lists booking ids", async function () {
    const response = await fetch(`${BOOKER}/booking`);
    assert.equal(response.ok, true);
    const body = (await response.json()) as Array<{ bookingid: number }>;
    assert.equal(Array.isArray(body), true);
    assert.ok(body.length > 0);
    assert.equal(typeof body[0].bookingid, "number");
  });
});
