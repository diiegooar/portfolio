import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

describe("API", () => {
  it("reports that it is running", async () => {
    const response = await exports.default.fetch(
      "https://example.com/api/health",
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("answers unknown routes with a JSON 404", async () => {
    const response = await exports.default.fetch(
      "https://example.com/api/nope",
    );

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "Not found" });
  });
});
