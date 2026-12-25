import { describe, expect, it } from "vitest";

import {
  initialValues,
  normalisePhone,
  orderMessage,
  pickupTimes,
  type PreOrderValues,
  validatePreOrder,
} from "./pre-order";

const valid: PreOrderValues = { ...initialValues, name: "Test Visitor", phone: "9876543210" };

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
});

it("offers pick-up only while the shop is open", () => {
  expect(pickupTimes.at(0)).toBe("7:00 AM");
  expect(pickupTimes).toContain("12:00 PM");
  expect(pickupTimes.at(-1)).toBe("8:30 PM");
});

it("keeps the visitor's name and number out of the message", () => {
  const message = orderMessage(valid);
  expect(message).toContain("Shuddh Desi Ghee Indori Poha");
  expect(message).not.toContain(valid.name);
  expect(message).not.toContain(valid.phone);
});
