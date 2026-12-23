# main-bot

A multi-purpose Discord bot built with **discord.js v14**: music, moderation, chat protection, leveling,
mini-games and a full server logging system. Every command and message is available in **English and Turkish**.

## Features

### 🎵 Music
Play from YouTube or Spotify links, queue, skip, pause/resume, stop, volume, shuffle, loop (song/queue),
forward/rewind and "now playing" — powered by [DisTube](https://distube.js.org).

### 🛡️ Moderation
Kick, ban, timeout, bulk message clear (by user or channel), move everyone between voice channels,
reset a member's roles and change nicknames.

### 💬 Chat guard
- **Anti-link** with an optional role that is allowed to post links
- **Anti-spam** and **all-caps** message filtering
- **Slow mode** per channel
- **Forbidden words** list

### ⚙️ Server systems
- **Welcome messages** and **auto-role** for new members
- **Register flow** with a role select menu (up to 6 roles) and a name/age modal
- **Join-to-create** voice channels with a configurable user limit; the channel owner gets a control panel
  with buttons to lock/unlock, hide/show, change the user limit (2–99) and transfer ownership
- **Ticket system** with a staff role
- **Suggestions** and **giveaways** with buttons
- **Log system:** joins/leaves, bans, moderation actions, messages (edits, deletes, deleted images), invites,
  voice activity, role and user updates, commands — either one channel per log type or everything in a
  single channel, created automatically if you want

### 🏆 Leveling & games
XP for chatting, levels, daily rewards and balance; gamble and rock-paper-scissors against other members.

### 🌐 Languages
When the bot joins a server it posts a language select menu (English / Turkish); the choice is stored per
server in MongoDB and all replies follow it. Slash command names and descriptions are localized too.

## Tech stack

Node.js · discord.js 14 · CommandKit · MongoDB (Mongoose) · DisTube + Spotify plugin · canvacord

## Setup

1. Create an application and bot in the [Discord Developer Portal](https://discord.com/developers/applications).
   Under **Bot → Privileged Gateway Intents**, enable **Server Members**, **Presence** and **Message Content**.
2. Invite the bot to your server with the `bot` and `applications.commands` scopes.
3. Clone and install:
   ```bash
   git clone https://github.com/CestnyTR/main-bot.git
   cd main-bot
   npm install
   ```
4. Create a `.env` file in the project root:
   ```env
   TOKEN=your-discord-bot-token
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/main-bot
   ```
5. Start the bot:
   ```bash
   node src/index.js
   ```
   Slash commands are registered automatically on startup. For development with auto-restart use
   `npx nodemon src/index.js` (on Windows: `run.cmd`).

> `canvas` needs native build tools. On Linux: `sudo apt install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev`

## Command groups

| Command | Subcommands |
|---|---|
| `/music` | `play`, `pause`, `resume`, `stop`, `skip`, `queue`, `now-playing`, `volume`, `shuffle`, `forward`, `rewind`, `loop` |
| `/modrate-system` | `kick`, `ban`, `timeout`, `clear`, `move-all`, `remove-role`, `chance-user-name` |
| `/chat-guard-system` | `anti-link`, `capital-letter`, `slow-mode`, `forbid-word` |
| `/server-system` | `welcome-config`, `autorole-configure`, `setup-register`, `join-to-create`, `ticket-setup`, `config-suggestions`, `giveaway-setup`, `setup-log-system` |
| `/level-system` | `daily`, `balance`, `level` |
| `/play-games` | `gamble`, `rps` |
| `/info` | `help` (browse commands by category), `server-info`, `user-info`, `emojimap` |

## Project structure

```
src/
├── commands/   # slash commands (one file per command group)
├── events/     # discord.js event handlers, grouped by event name
├── models/     # Mongoose schemas (guild settings, levels, tickets, logs…)
├── lang/       # en.json / tr.json translations
└── utils/      # language handling, XP calculation, helpers
```

## Note

This is a personal learning project. YouTube playback depends on `ytdl-core`, which can break when
YouTube changes its internals.

## License

[MIT](LICENSE)
