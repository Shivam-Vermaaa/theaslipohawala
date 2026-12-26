import { afterEach, describe, expect, it, vi } from "vitest";

import { emailUrl, whatsappUrl } from "./contact";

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

describe("emailUrl", () => {
  it("writes spaces as %20, which mail apps can read", () => {
    expect(emailUrl("2 x Poha & Halwa")).toBe(
      "mailto:theaslipohawala@gmail.com?subject=Pre-Order&body=2%20x%20Poha%20%26%20Halwa",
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
