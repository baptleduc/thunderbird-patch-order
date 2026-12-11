// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>
// Next and previous patch of the series, from the keyboard
messenger.commands.onCommand.addListener(async (name, tab) => {
  if (!tab) [tab] = await messenger.tabs.query({ active: true, currentWindow: true });
  const sel = await displayedMessage(tab);
  if (!sel) return;
  const { patches } = await findSeries(sel);
  // A reply has the subject of its patch, so this works from a reply too
  const i = patches.findIndex(p => p.n === patchNum(sel.subject));
  const next = patches[i + (name === 'next-patch' ? 1 : -1)];
  if (next) await openMessage(tab, next.msg.id);
});
