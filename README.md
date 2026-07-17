# discord-webhook-logger

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](#)
[![Discord](https://img.shields.io/badge/Discord-webhook-5865F2?logo=discord&logoColor=white)](#)
[![Build100](https://img.shields.io/badge/Build100-%2309-blue)](#)

> **Real Discord integration** — push deploy failures, payment alerts, and app logs to a channel via Incoming Webhooks. Zero dependencies.

---

## Overview

Use Discord as a cheap on-call channel. One webhook URL, structured embeds by severity.

## Problem statement

Teams want Slack-like alerts without Slack pricing. Discord webhooks are free but examples are scattered one-liners without levels/fields/CLI.

## Features

- `log(level, title, description, fields)` embeds  
- Levels: info / success / warn / error / debug  
- CLI for CI  
- `DRY_RUN`  

## Installation

```bash
git clone https://github.com/meetdavehq/discord-webhook-logger.git
cd discord-webhook-logger
copy .env.example .env
# paste webhook URL
```

## Usage

```bash
set DRY_RUN=true
node src/cli.js --level=error --title="Payment failed" --msg="order PSK_123"

# in app
import { DiscordWebhook } from "./src/discord.js";
const d = new DiscordWebhook(process.env.DISCORD_WEBHOOK_URL);
await d.log("success", "Deployed", "v1.2.0 live", { env: "production" });
```

## Configuration

| Env | Description |
|---|---|
| `DISCORD_WEBHOOK_URL` | Full webhook URL |
| `DRY_RUN` | Print only |

## API Reference

`DiscordWebhook#send`, `#log`, `#text`

## Folder structure

```
discord-webhook-logger/
├── src/discord.js
├── src/cli.js
├── examples/
└── tests/
```

## Architecture

```
App/CI → DiscordWebhook → POST discord.com/api/webhooks/...
```

## Roadmap

- [ ] Rate-limit helper  
- [ ] File attach via multipart  

## Contributing

CONTRIBUTING.md

## License

MIT

## SEO keywords

discord webhook nodejs, discord alerts ci, discord embed logger, deploy notification discord

## Related projects

- Build100 #5 `telegram-form-notifier`

## Credits

Build100 project #9.

## FAQ

**Is the webhook secret?**  
Treat URL like a password — anyone with it can post.

## Troubleshooting

| Issue | Fix |
|---|---|
| 404 | Webhook deleted/regenerated |
| 429 | Back off — Discord rate limits |

## Future improvements

- Batch multiple embeds  


## Author

Built by **Dave** ([@meetdavehq](https://github.com/meetdavehq)) as part of the Build100 challenge.

- Portfolio: [meetdave.space](https://meetdave.space)
- GitHub: [github.com/meetdavehq](https://github.com/meetdavehq)
- Email: olumefundavid@gmail.com


---

**Build100 project #9** · Beginner · Node + Discord · v1.0.0
