<img src="icon.svg" alt="Patch Order logo" width="96" align="right">

# Patch Order

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-ffdd00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/baptistelee)

A Thunderbird / Betterbird extension for reading patch series from a mailing
list in patch order (0/N, 1/N, ... N/N) instead of the order they arrived in.

> [!WARNING]
> This project was vibe coded. I needed to read patch series in patch order in
> my mail client, and wanted the tool more than the time to write it. An AI
> coding assistant wrote the code, I directed and reviewed the changes.
> Expect rough edges, and report them.

![Patch order in Thunderbird: the series in patch order, with its replies and reviews](docs/demo.gif)

## Keyboard

- `Alt+Shift+Down`: next patch of the series
- `Alt+Shift+Up`: previous patch

Change them in Settings > Add-ons > ⚙ > Manage Extension Shortcuts.

## Build

```
npm run build
```

Then Settings > Add-ons > ⚙ > Install Add-on From File.

## Tests

```
npm install
npm test
```

Format the code with `npm run format` ([Prettier](https://prettier.io/)).

Unit tests cover the subject, review tag and lore URL parsing; functional
tests run the popup, the keyboard commands and the settings page against a
fake Thunderbird API and mailbox (`tests/fake.js`).

## License

Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>

GPL-3.0-or-later, see [LICENSE](LICENSE).
