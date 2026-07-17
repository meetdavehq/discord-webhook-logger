import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { COLORS, DiscordWebhook } from "../src/discord.js";

describe("DiscordWebhook", () => {
  it("has color map", () => {
    assert.ok(COLORS.error);
    assert.ok(COLORS.success);
  });

  it("builds without throwing", () => {
    const d = new DiscordWebhook("https://discord.com/api/webhooks/1/abc");
    assert.ok(d.url.includes("webhooks"));
  });
});
