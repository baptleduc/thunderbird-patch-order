// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>
// Next and previous patch of the series, from the keyboard
async function step(name, tab) {
  if (!tab) [tab] = await messenger.tabs.query({ active: true, currentWindow: true });
  const sel = await displayedMessage(tab);
  if (!sel) return;
  const { patches } = await findSeries(sel);
  // A reply has the subject of its patch, so this works from a reply too.
  // A reply whose subject was edited has no patch number: stay there.
  const i = patches.findIndex(p => p.n === patchNum(sel.subject));
  if (i < 0) return;
  const next = patches[i + (name === 'next-patch' ? 1 : -1)];
  if (next) await openMessage(tab, next.msg.id);
}

messenger.commands.onCommand.addListener((name, tab) => step(name, tab).catch(console.error));
