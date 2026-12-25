import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("SITE_URL", () => {
  it("is the live domain when nothing is set", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    const { SITE_URL } = await import("./shop");
    expect(SITE_URL).toBe("https://theaslipohawala.in");
  });

  it("stops the build when it is set to localhost", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
    await expect(import("./shop")).rejects.toThrow("NEXT_PUBLIC_SITE_URL");
  });
});

describe("details for search engines", () => {
  it("accepts coordinates and splits the profile list", async () => {
    vi.stubEnv("NEXT_PUBLIC_COORDINATES", "12.34567,76.54321");
    vi.stubEnv("NEXT_PUBLIC_PROFILE_URLS", "https://a.example/shop, https://b.example/shop");
    const { shop } = await import("./shop");
    expect(shop.coordinates).toBe("12.34567,76.54321");
    expect(shop.profileUrls).toEqual(["https://a.example/shop", "https://b.example/shop"]);
  });
});
