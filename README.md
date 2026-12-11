# Patch Series

A Thunderbird / Betterbird extension for reading a patch series from a mailing
list as a series: its patches in order (0/N, 1/N, ... N/N) rather than in the
order they arrived in, the replies and review tags of each, and its other
versions.

> [!WARNING]
> This project was vibe coded. I needed to read patch series in patch order in
> my mail client, and wanted the tool more than the time to write it. An AI
> coding assistant wrote the code, I directed and reviewed the changes.
> Expect rough edges, and report them.

Open any message of a series (cover letter, patch or reply; `[PATCH]` or
`[RFC]`) and click
**Patch series** in the message header toolbar. The popup shows:

- the patches of the series in order, with the numbers of any missing ones;
- the replies to each patch, nested by In-Reply-To as b4 does, unread ones
  in bold;
- the Reviewed-by / Acked-by / Tested-by tags given in the replies;
- « and » to jump to the previous or next version of the series (v1, v2...);
- 🔗 links that open the series or a message on lore.kernel.org.

A patch belongs to the series when its References lead to the cover letter
(or to patch 1 without a cover letter), so series sent without threading
(`git send-email --no-thread`) are not found.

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
