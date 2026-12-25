import { describe, expect, it } from "vitest";

import { getOpenStatus } from "./opening-hours";

/** Kanpur is UTC+5:30 all year. */
const kanpur = (time: string) => new Date(`2026-12-24T${time}:00+05:30`);

describe("getOpenStatus", () => {
  it.each([
    ["00:00", "before-opening"],
    ["06:59", "before-opening"],
    ["07:00", "open"],
    ["20:59", "open"],
    ["21:00", "after-closing"],
    ["23:59", "after-closing"],
  ])("at %s it is %s", (time, expected) => {
    expect(getOpenStatus(kanpur(time))).toBe(expected);
  });
});
