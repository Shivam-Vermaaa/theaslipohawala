import { afterEach, describe, expect, it, vi } from "vitest";

import { whatsappUrl } from "./contact";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("whatsappUrl", () => {
  it("keeps digits only and encodes the message", () => {
    expect(whatsappUrl("+910000000000", "2 x Poha & Halwa")).toBe(
      "https://wa.me/910000000000?text=2+x+Poha+%26+Halwa",
    );
  });
});

describe("contact details from the environment", () => {
  it("switches an action off while its detail is empty", async () => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "");
    const { getContactHref } = await import("./contact");
    expect(getContactHref("whatsapp")).toBeNull();
  });

  it("stops the build when a number has the wrong format", async () => {
    vi.stubEnv("NEXT_PUBLIC_PHONE_NUMBER", "12345");
    await expect(import("./contact")).rejects.toThrow("NEXT_PUBLIC_PHONE_NUMBER");
  });
});
