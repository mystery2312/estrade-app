# Make an Estrade plugin

A plugin adds something to the Estrade assistant for Windows: covers from another site, your own game library on a server, a button that does something useful. It is a small folder with a `plugin.json` file and some JavaScript. No tools to install, nothing to compile.

Works with the Estrade assistant **2.14.0** or later, which updates itself. API version: **1**.

**Building with an AI?** Give it [this file](https://estrade-gaming.duckdns.org/plugins/estrade-plugins-ai.md) and describe your idea: it holds the whole API, the rules and working templates.

## Your first plugin

Create a folder with two files.

`plugin.json`

```json
{
  "api": 1,
  "id": "my-plugin",
  "name": "My plugin",
  "version": "1.0.0",
  "author": "You",
  "description": "Counts my games.",
  "permissions": ["games"]
}
```

`main.js`

```js
estrade.action('count', 'Count my games', async () => {
  const games = await estrade.games.list();
  return `You have ${games.length} games`;
});
```

In the assistant, open **Plugins**, then **For developers**, **Load a folder**, and choose your folder. A “Count my games” button appears. After each change, click **Reload**. **See the log** shows your `console.log` and your errors, and **Tools** opens the browser developer tools.

## Examples

| Plugin | What it shows |
| --- | --- |
| [hello](https://estrade-gaming.duckdns.org/plugins/hello.zip) | Action button, settings, storage |
| [steamgriddb](https://estrade-gaming.duckdns.org/plugins/steamgriddb.zip) | Covers, API key |
| [romm](https://estrade-gaming.duckdns.org/plugins/romm.zip) | Game library on your own server, downloads |

Each one is a `.zip` you can install as is, or unzip to read the code. For autocompletion in your editor, put [estrade.d.ts](https://estrade-gaming.duckdns.org/plugins/estrade.d.ts) in your folder and start `main.js` with `/// <reference path="estrade.d.ts" />`.

## plugin.json

| Field | Required | Content |
| --- | --- | --- |
| `api` | yes | `1` |
| `id` | yes | 3 to 40 characters: lowercase letters, digits, `-`. Starts with a letter. Never change it: updates and settings depend on it |
| `name` | yes | Text, or one text per language |
| `version` | yes | Three numbers: `1.0.0` |
| `main` | no | Script to load, `main.js` by default. It is a JavaScript module: `import './other.js'` works |
| `description`, `author` | no | Shown to the user |
| `homepage` | no | An `https://` address, opened by the “See the website” button |
| `permissions` | no | `games`, `covers`, `library` (see below) |
| `hosts` | no | Sites the plugin can reach: `api.example.com` or `*.example.com`. Always `https`, on the usual port |
| `settings` | no | Settings the user can fill in |

A text per language looks like `{ "en": "My plugin", "fr": "Mon plugin" }`. Estrade speaks French, English, Dutch, German, Spanish and Italian. English is used when a language is missing.

### Settings

Estrade draws the form for you.

```json
"settings": [
  { "key": "server", "type": "url", "label": "Address of your server", "help": "For example http://192.168.1.20:8080" },
  { "key": "token", "type": "password", "label": "Token" },
  { "key": "region", "type": "select", "label": "Region", "options": [{ "value": "eu", "label": "Europe" }, { "value": "us", "label": "America" }] },
  { "key": "exact", "type": "checkbox", "label": "Exact names only", "default": true }
]
```

- Types: `text`, `password`, `url`, `checkbox`, `select`.
- `url`: the plugin can reach the address the user typed, even in `http` and on the home network. That is the only way to reach a local server. No `default` allowed.
- `password`: encrypted by Windows, and never shown again.
- Saving the settings restarts the plugin.

## The API

Everything is in the global `estrade` object. Every function except `estrade.info` returns a promise.

### Always available

| Function | Result |
| --- | --- |
| `estrade.info` | `{ api, version, id, lang }`. `version` is the assistant’s, `id` is your plugin’s. `lang` is `fr`, `en`, `nl`, `de`, `es` or `it` |
| `estrade.settings()` | Values of your settings, by `key` |
| `estrade.storage.get(key)` | Stored value, or `null` |
| `estrade.storage.set(key, value)` | Stores anything that fits in JSON. `null` erases. 1 MB in total |
| `estrade.fetch(url, options)` | Network request, see below |
| `estrade.notify(text)` | Shows a short message, one per second at most |
| `estrade.action(id, label, run)` | Adds a button to your plugin. If `run` returns a text, it is shown. 10 buttons at most |

`estrade.fetch` replaces the browser’s `fetch`, which is blocked. Options: `method`, `headers`, `body` (text or `Uint8Array`) and `type`: `text` (default), `json` or `bytes`. The result is a plain object:

```js
const r = await estrade.fetch('https://api.example.com/games', { type: 'json', headers: { Authorization: 'Bearer …' } });
if (r.ok) console.log(r.status, r.headers['content-type'], r.data);
```

Limits: 20 MB and 30 seconds per request. Redirects must also lead to an allowed address. Your headers are not sent on to another site.

### Permission `games`

`estrade.games.list()` gives the user’s games: `{ id, name, source, console, onTv }`. `console` is a code from the table below, or `null`. File paths are never given. `source` says where the game comes from:

| `source` | Game |
| --- | --- |
| `Steam`, `Epic`, `GOG` | These stores |
| `Xbox`, `EA`, `Ubisoft`, `Battle.net`, `Amazon` | These stores, since assistant 2.15.0 |
| `PC` | An `.exe` added by the user |
| Any other text | The emulator’s name |

More stores may be added: always handle a `source` you do not know. In `console`, `xbox` means the first Xbox console, not the store: a Game Pass game has the console `win`.

### Permission `covers`

```js
estrade.covers.provide(async (game) => {
  // game: { name, console, file, steam }
  return 'https://images.example.com/cover.png'; // or null
});
```

Called for each game without a cover, before Estrade’s own search. Return an address, `{ url, headers }`, or `null` if you have nothing. PNG or JPEG, 15 MB at most, portrait 3:4 if possible (600 × 800). `file` is the file name without its folder, `steam` the Steam number or `null`.

### Permission `library`

For a game library stored elsewhere, such as the user’s own server.

```js
estrade.library.provide({
  list: async () => [{ id: '12', name: 'My game', console: 'snes', file: 'My game.sfc', size: 1048576 }],
  download: async (id) => ({ url: `https://files.example.com/${id}`, headers: {} }),
});
```

- Estrade shows the list, with a search field and a **Download** button.
- `download` only gives the address. Estrade downloads the file and puts it in the right emulator’s folder.
- Only the file types of the console’s emulator are accepted, one file per game. Disc images in several files (`.cue`, `.gdi`, `.m3u`) are not supported yet.
- An existing file is never replaced. 20,000 games at most.

### Console codes

| Code | Console | Code | Console |
| --- | --- | --- | --- |
| `nes` | NES | `ps1` | PlayStation |
| `snes` | Super Nintendo | `ps2` | PlayStation 2 |
| `n64` | Nintendo 64 | `ps3` | PlayStation 3 |
| `gc`, `wii` | GameCube, Wii | `psp` | PSP |
| `wiiu` | Wii U | `x360` | Xbox 360 |
| `switch` | Switch | `md`, `sms`, `gg` | Mega Drive, Master System, Game Gear |
| `gb`, `gbc`, `gba` | Game Boy, Color, Advance | `saturn`, `dc` | Saturn, Dreamcast |
| `ds`, `3ds` | DS, 3DS | `pce` | PC Engine |
| `win` | PC game | `arcade` | Arcade |

`estrade.games.list()` can give a few others, such as `ps4` or `xbox`. A `library` accepts all those in the table, except `win` and `ps3`.

## What a plugin cannot do

Each plugin runs in its own hidden, sandboxed page. No access to files, programs, Sunshine or the other plugins, and no Node.js. `eval`, windows, camera and direct network access are blocked. The user sees the permissions and hosts before installing.

A plugin runs only while the assistant’s window is open. It stops when the window closes, so that nothing slows down a game. If a function does not answer within 30 seconds (2 minutes for a button or a list), the plugin is stopped.

Since assistant 2.15.0, the user can also turn all plugins off in the settings, for example with “Lighten everything” on a modest PC. Your plugin is then not loaded; its settings and storage stay. So save your state with `estrade.storage` as you go, and avoid fast timers and long loops.

## When something fails

Start with **See the log**, then **Tools**. A refused call throws an error, which you can handle with `try` and `catch`.

| Message | What to do |
| --- | --- |
| `Permission "games" is missing in plugin.json` | Add it to `permissions`, then reload |
| `Address not allowed: https://…` | Add the site to `hosts`, or use a `url` setting |
| `Response too large` | Over 20 MB: ask for less data at a time |
| `Too many redirects`, `Network error` | The address does not answer, or loops |
| `Storage is limited to 1 MB per plugin` | Store less, delete with `null` |
| `10 actions at most` | Group your buttons |

## Publishing your plugin

1. Put the files in a `.zip`, with `plugin.json` at the top or in a single folder. 5 MB at most, 200 files. Allowed types: `js`, `mjs`, `json`, `png`, `jpg`, `webp`, `md`, `txt`.
2. Put it on GitHub and publish a release with the `.zip`, named after your `id` (`my-plugin.zip`). Give the repository the topic **`estrade-plugin`**: that is how people [find plugins](https://github.com/topics/estrade-plugin).
3. [Submit it to the catalogue](https://github.com/mystery2312/estrade-app/issues/new?template=plugin.yml). Its code is reviewed. If accepted, it appears in everyone's assistant with an **Install** button.

The catalogue is not mandatory: give your `.zip` to anyone. On the Plugins page, under **A plugin from elsewhere**, the user clicks **Install a .zip file**. Estrade warns that it has not checked this file and that they install it at their own risk; the plugin then keeps the label “Not checked by Estrade”. It is sandboxed like the others. To update, they install the new one the same way: their settings are kept.

### Sending an update

1. Raise `version` in `plugin.json`.
2. Publish a new release on the same GitHub repository, with the new `.zip`.
3. [Tell us](https://github.com/mystery2312/estrade-app/issues/new?template=plugin-maj.yml), and say what changes.

The changes are reviewed, then everyone sees an **Update** button in the assistant. Settings are kept. An update can only come from the original repository: if you move, say so in an issue.

### Rules

- Plugins must not provide games, BIOS files or keys, nor point to sites that share them without permission.
- Say clearly what you send, and where.
- Do not present your plugin as made by Estrade.

Estrade does not check plugins from outside the catalogue. A question or a missing function? [Open an issue](https://github.com/mystery2312/estrade-app/issues).

## Compatibility

| Assistant | What changes for plugins |
| --- | --- |
| 2.14.0 | First version of the API |
| 2.15.0 | New `source` values. Plugins can be turned off in the settings. No function changes |

Version 1 of the API will only gain functions: a plugin that works today keeps working. If something had to break, `api` would become `2`, and it would be announced well in advance.
