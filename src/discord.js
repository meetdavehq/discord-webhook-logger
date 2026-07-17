/**
 * Discord incoming webhook client.
 * @see https://discord.com/developers/docs/resources/webhook#execute-webhook
 */

const COLORS = {
  info: 0x3b82f6,
  success: 0x22c55e,
  warn: 0xf59e0b,
  error: 0xef4444,
  debug: 0x94a3b8,
};

export class DiscordWebhook {
  /** @param {string} url Discord webhook URL */
  constructor(url) {
    if (!url || !url.includes("discord")) {
      // allow dry construction; validate on send if not dry
    }
    this.url = url;
  }

  /**
   * @param {{
   *   content?: string,
   *   username?: string,
   *   avatar_url?: string,
   *   embeds?: object[],
   * }} body
   */
  async send(body) {
    if (!this.url) throw new Error("DISCORD_WEBHOOK_URL is required");
    const res = await fetch(this.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Discord webhook failed HTTP ${res.status}: ${text}`);
    }
    // 204 no content on success
    return { ok: true, status: res.status };
  }

  /**
   * Structured log-style embed.
   * @param {"info"|"success"|"warn"|"error"|"debug"} level
   * @param {string} title
   * @param {string} [description]
   * @param {Record<string, string|number|boolean|null|undefined>} [fields]
   */
  async log(level, title, description = "", fields = {}) {
    const embed = {
      title: `[${level.toUpperCase()}] ${title}`,
      description: description || undefined,
      color: COLORS[level] ?? COLORS.info,
      timestamp: new Date().toISOString(),
      fields: Object.entries(fields)
        .filter(([, v]) => v !== undefined && v !== null && v !== "")
        .map(([name, value]) => ({
          name,
          value: String(value).slice(0, 1024),
          inline: true,
        })),
      footer: { text: "discord-webhook-logger" },
    };

    return this.send({ embeds: [embed] });
  }

  /** @param {string} message plain content (max ~2000) */
  async text(message) {
    return this.send({ content: message.slice(0, 2000) });
  }
}

export { COLORS };
