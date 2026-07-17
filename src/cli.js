#!/usr/bin/env node
/**
 *   DISCORD_WEBHOOK_URL=... node src/cli.js --level=error --title="Deploy failed" --msg="Exit 1"
 *   DRY_RUN=true node src/cli.js --level=info --title=Hello
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DiscordWebhook } from "./discord.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#") || !t.includes("=")) continue;
    const i = t.indexOf("=");
    const k = t.slice(0, i).trim();
    let v = t.slice(i + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (process.env[k] === undefined) process.env[k] = v;
  }
}

function arg(name, def) {
  const h = process.argv.find((a) => a.startsWith(`--${name}=`));
  return h ? h.slice(name.length + 3) : def;
}

async function main() {
  const level = arg("level", "info");
  const title = arg("title", "Notification");
  const msg = arg("msg", arg("message", ""));
  const dry = String(process.env.DRY_RUN || "false").toLowerCase() === "true";
  const url = process.env.DISCORD_WEBHOOK_URL || "";

  const payload = { level, title, msg, dry_run: dry };

  if (dry) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const client = new DiscordWebhook(url);
  const result = await client.log(level, title, msg, {
    host: process.env.COMPUTERNAME || process.env.HOSTNAME || "local",
  });
  console.log(JSON.stringify(result));
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
