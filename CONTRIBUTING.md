# Contributing to Patch Series

Thank you for your interest in contributing to Patch Series!

## Submitting contributions

Contributions go through pull requests on GitHub:

1. Fork the repository and create a branch from `master`.
2. Make one logical change per commit, each with a clear message saying
   what it changes and why (see [Commit messages](#commit-messages)).
3. Format the code with [Prettier](https://prettier.io/), run the
   tests, and add a test for what a commit fixes or adds:

       make format
       make tests

   Without Prettier and jsdom installed, run them in the image of the
   CI instead: `make docker-format docker-tests` (needs Docker).

4. Open a pull request against `master`.

The CI must pass (formatting, tests and the build of the package) and
the code owner reviews every pull request before it is merged. `master`
keeps a linear history: a pull request is rebased onto it, so each of
its commits stays as you wrote it. Answer the review by updating your
commits and pushing again; a new push dismisses the earlier approvals.

You do not need a perfect commit to start. If you want a new feature or
a change in behaviour, a pull request is often the best way to show
exactly what you mean, even if it is rough. It is much easier to discuss
working code than a description.

## Commit messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):
the subject is `type(scope): description`.

    feat(popup): show the review tags given in the replies
    fix(series): find a v2 sent in reply to the v1 cover letter

The type is `feat` for a new feature, `fix` for a bug fix, `test` for
the tests, `docs` for the README and this guide, `refactor` for a change
that neither fixes nor adds, `style` for formatting only, `build` for
packaging and development tools, `ci` for the GitHub workflows, or
`chore` for the rest (`.gitignore`, `CODEOWNERS`).

The scope is the part of the extension the commit changes: the name of
the file without its extension (`popup`, `series`, `background`,
`manifest`), or `settings` for the settings page (`options.html`,
`options.js`). When a commit touches several parts, use the one the
change is about: a new setting is `feat(settings)`, even though the
popup reads it. Leave the scope out when no part fits (`docs:`,
`test:`).

Keep the description short, lower case and in the imperative mood, and
explain in the body why the change is needed, not only what it does.

## How pull requests are reviewed

Every pull request is reviewed to make sure it fits the overall
direction and plans of the project. This means your commits may be
reworked or adjusted before they are merged. Depending on how much needs
to change, a commit will be:

- **merged as-is**, when no changes are needed;
- **amended with a note**, when small changes are needed; the note
  goes below your `Signed-off-by:` trailer and says what was changed,
  for example:

      Signed-off-by: Your Name <your.email@example.com>
      [maintainer: renamed the option, updated the README]

- **rewritten**, when larger changes are needed; you still get credit
  through `Co-developed-by:` and `Signed-off-by:` trailers with
  your name.

A reworked commit does not mean your work was not useful. Your pull
request showed what was needed, and that is often the hardest part.

## Licensing

This project is licensed under the
[GNU General Public License, version 3 or later (GPL-3.0-or-later)](LICENSE).
By submitting a contribution, you agree to license your work under this
license.

## Developer Certificate of Origin

All contributions must include a `Signed-off-by:` trailer in each
commit message, certifying that you wrote or otherwise have the right to
submit the code under the project's open source license. This follows the
[Developer Certificate of Origin (DCO)](https://developercertificate.org/)
process used by the Linux kernel and many other open source projects.

To add your sign-off, use `git commit -s` or manually append the
following line to your commit message:

    Signed-off-by: Your Name <your.email@example.com>

### AI-assisted contributions

Contributions written fully or partly with LLMs and other AI tools are
accepted. They go through the same review as any other pull request
(see [How pull requests are reviewed](#how-pull-requests-are-reviewed)),
and they must
follow the rules below.

AI agents (LLMs, coding assistants, etc.) are NOT permitted to use
`Signed-off-by:`, `Co-developed-by:` or `Co-Authored-By:` trailers, as
they cannot certify the DCO. Additionally, these trailers require an
email address and AI agents typically use bogus addresses that
interfere with workflows where valid contact information is expected.

A commit written fully or partly with an AI tool must say so with an
`Assisted-by:` trailer, naming the agent and the model, above your
`Signed-off-by:`:

    Assisted-by: Claude:claude-opus-5-5
    Signed-off-by: Your Name <your.email@example.com>

This follows the format of the Linux kernel: `AGENT_NAME:MODEL_VERSION`,
optionally followed by the other tools used.

The human contributor remains responsible for reviewing all AI-generated
changes, ensuring correctness, and certifying the DCO via their own
`Signed-off-by:` trailer. The machine does not have any agency and
therefore you, the human, are the sole entity responsible for all
decisions.
