<p align="center"><img src="src/icon.svg" alt="Patch Series logo" width="96"></p>

<h1 align="center">Patch Series</h1>

<p align="center"><a href="https://buymeacoffee.com/baptistelee"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-ffdd00?logo=buymeacoffee&amp;logoColor=black" alt="Buy me a coffee"></a></p>

A Thunderbird / Betterbird extension for reading a patch series from a mailing
list as a series: its patches in order (0/N, 1/N, ... N/N) rather than in the
order they arrived in, the replies and review tags of each, and its other
versions.

> [!WARNING]
> This project was vibe coded. I needed to read patch series in patch order in
> my mail client, and wanted the tool more than the time to write it. An AI
> coding assistant wrote the code, I directed and reviewed the changes.
> Expect rough edges, and report them.

![Patch series in Thunderbird: the series in patch order, with its replies and reviews](docs/demo.gif)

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

## How to contribute

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md)
for how to write the commits, run the tests and sign off your work.

## License

Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>

GPL-3.0-or-later, see [LICENSE](LICENSE).
