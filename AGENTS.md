# Agent guidelines for Patch Series

Follow [CONTRIBUTING.md](CONTRIBUTING.md); this file only adds what is
specific to coding agents, whichever the agent.

## Layout

- `src/`: the extension, packaged as is by `npm run build`.
- `src/series.js`: finding a series, its replies and versions. Shared by the
  popup and the background page, loaded as plain scripts (no modules, its
  functions are globals), so it must not touch the DOM.
- `src/popup.html`/`popup.js`, `src/background.js` (keyboard commands),
  `src/options.html`/`options.js`, `src/manifest.json`.
- `tests/fake.js`: a fake of the Thunderbird `messenger` API over an
  in-memory mailbox; `tests/*.test.js` run the real scripts against it.

## Changes

- Run `npm run format` then `npm test` after any change; `npm run format:check`
  must pass. A fix or a feature comes with a test
  that fails without it.
- A visible change to the popup: run `npm run demo` to record
  `docs/demo.gif` again in a real Thunderbird (needs sway, Xwayland, ffmpeg
  and python-xlib).
- A new `messenger` call needs the fake in `tests/fake.js` to support it,
  and may need a permission in `src/manifest.json`.
- Never publish the extension (addons.thunderbird.net or elsewhere) or post
  anywhere shared without the human confirming first.

## Commits

- Work on a branch and open a pull request against `master` for the human
  to review; never push to `master`.
- One logical change per commit, subject in Conventional Commits form as
  CONTRIBUTING.md says (`feat(popup):`, `fix(series):`, `test:`, `docs:`...),
  body saying why.
- Do not add `Signed-off-by`: only the human can certify the Developer
  Certificate of Origin. The human reviews the change and adds their own.
- Add `Assisted-by: <agent>:<model>` above the `Signed-off-by`, naming
  yourself and your model, for example `Assisted-by: Claude:claude-opus-5-5`.
  No `Co-Authored-By`.
