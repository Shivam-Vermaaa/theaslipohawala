import { afterEach, describe, expect, it, vi } from "vitest";

import {
  initialValues,
  normalisePhone,
  orderMessage,
  pickupLabel,
  pickupTimes,
  type PreOrderValues,
  sendPreOrder,
  validatePreOrder,
} from "./pre-order";

const valid: PreOrderValues = { ...initialValues, name: "Test Visitor", phone: "9876543210" };

/** Kanpur is UTC+5:30 all year. */
const kanpur = (time: string) => new Date(`2026-12-26T${time}:00+05:30`);
const morning = kanpur("06:00");

describe("normalisePhone", () => {
  it.each(["9876543210", "+91 98765 43210", "+91-9876543210", "09876543210", "919876543210"])(
    "reads %s as ten digits",
    (input) => expect(normalisePhone(input)).toBe("9876543210"),
  );
});

describe("validatePreOrder", () => {
  it("accepts complete details", () => {
    expect(validatePreOrder(valid)).toEqual({});
  });

  it("asks for a name and number when the form is untouched", () => {
    expect(Object.keys(validatePreOrder(initialValues))).toEqual(["name", "phone"]);
  });

  it.each(["", "98765", "1234567890", "98765432101", "abcdefghij"])(
    "rejects the number %j",
    (phone) => expect(validatePreOrder({ ...valid, phone })).toHaveProperty("phone"),
  );

  it.each(["0", "11", "1.5", "two"])("rejects %j plates", (quantity) => {
    expect(validatePreOrder({ ...valid, quantity })).toHaveProperty("quantity");
  });

  it("rejects a dish or time that is not offered", () => {
    const errors = validatePreOrder({ ...valid, dishId: "pizza", pickupTime: "9:00 PM" });
    expect(Object.keys(errors)).toEqual(["dishId", "pickupTime"]);
  });

  it.each([
    ["Today", "7:00 AM", "06:59", true],
    ["Today", "7:00 AM", "07:00", false],
    ["Today", "7:30 AM", "07:00", true],
    ["Today", "8:30 PM", "20:30", false],
    ["Today", "7:00 AM", "00:10", true],
    ["Tomorrow", "7:00 AM", "21:30", true],
  ])("%s at %s, ordered at %s: accepted is %s", (pickupDay, pickupTime, time, accepted) => {
    const errors = validatePreOrder({ ...valid, pickupDay, pickupTime }, kanpur(time));
    expect(errors).toEqual(accepted ? {} : { pickupTime: "This time has passed today." });
  });
});

describe("pickupLabel", () => {
  it.each([
    ["Today", "00:10", /Sat.* 26 Dec, 7:00 AM/],
    ["Tomorrow", "00:10", /Sun.* 27 Dec, 7:00 AM/],
    ["Tomorrow", "23:50", /Sun.* 27 Dec, 7:00 AM/],
  ])("%s, ordered at %s in Kanpur", (pickupDay, time, expected) => {
    expect(pickupLabel({ ...valid, pickupDay }, kanpur(time))).toMatch(expected);
  });
});

it("offers pick-up only while the shop is open", () => {
  expect(pickupTimes.at(0)).toBe("7:00 AM");
  expect(pickupTimes).toContain("12:00 PM");
  expect(pickupTimes.at(-1)).toBe("8:30 PM");
});

it("keeps the visitor's name and number out of the message", () => {
  const message = orderMessage(valid, morning);
  expect(message).toContain("Shuddh Desi Ghee Indori Poha");
  expect(message).not.toContain(valid.name);
  expect(message).not.toContain(valid.phone);
});

describe("sendPreOrder", () => {
  afterEach(() => vi.unstubAllGlobals());

  const reply = (body: string, status = 200) => {
    const fetchMock = vi.fn<typeof fetch>(async () => new Response(body, { status }));
    vi.stubGlobal("fetch", fetchMock);
    return fetchMock;
  };

  it("sends everything the shop needs to prepare the order", async () => {
    const fetchMock = reply('{"success":true}');
    expect(await sendPreOrder({ ...valid, phone: "098765 43210" }, morning, "test-key")).toBe(true);

    const body = fetchMock.mock.calls[0]?.[1]?.body as FormData;
    expect(Object.fromEntries(body)).toEqual({
      access_key: "test-key",
      subject: expect.stringMatching(
        /^\[Pre-Order\] 1 x Shuddh Desi Ghee Indori Poha, Sat.* 26 Dec, 7:00 AM$/,
      ),
      from_name: "The Asli Poha Wala",
      name: "Test Visitor",
      phone: "+919876543210",
      plate: "Shuddh Desi Ghee Indori Poha",
      quantity: "1",
      pickup: expect.stringMatching(/^Sat.* 26 Dec, 7:00 AM$/),
    });
  });

  it.each([
    ['{"success":false}', 200],
    ['{"success":true}', 500],
    ["<html>Bad gateway</html>", 200],
  ])("does not claim success for %s with status %i", async (body, status) => {
    reply(body, status);
    expect(await sendPreOrder(valid, morning, "test-key")).toBe(false);
  });

  it("does not claim success when the visitor is offline", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    expect(await sendPreOrder(valid, morning, "test-key")).toBe(false);
  });
});
