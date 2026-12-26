import { afterEach, describe, expect, it, vi } from "vitest";

import { canAddToIosHomeScreen, rememberDismissal, wasDismissedRecently } from "./install";

afterEach(() => vi.unstubAllGlobals());

describe("canAddToIosHomeScreen", () => {
  const iPhone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15";
  const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15";

  it.each([
    ["an iPhone", iPhone, 5, true],
    ["an iPad, which says it is a Mac", mac, 5, true],
    ["a Mac", mac, 0, false],
    ["the browser inside Instagram", `${iPhone} Instagram 390.0`, 5, false],
    ["an Android phone", "Mozilla/5.0 (Linux; Android 15; Pixel 7) Chrome/140.0", 5, false],
  ])("%s", (_, userAgent, touchPoints, expected) => {
    expect(canAddToIosHomeScreen(userAgent, touchPoints)).toBe(expected);
  });
});

describe("wasDismissedRecently", () => {
  const day = 24 * 60 * 60 * 1000;
  const now = Date.UTC(2026, 11, 26);

  it("asks again after 30 days", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
    expect(wasDismissedRecently(now)).toBe(false);
    rememberDismissal(now);
    expect(wasDismissedRecently(now + 29 * day)).toBe(true);
    expect(wasDismissedRecently(now + 30 * day)).toBe(false);
  });

  it("keeps working when the browser blocks storage", () => {
    const blocked = () => {
      throw new DOMException("Blocked", "SecurityError");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
    expect(() => rememberDismissal(now)).not.toThrow();
    expect(wasDismissedRecently(now)).toBe(false);
  });
});
