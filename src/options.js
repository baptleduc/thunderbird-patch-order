// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>
// Every checkbox of the page is a setting stored under its id, off by default
const boxes = [...document.querySelectorAll('input[type=checkbox]')];
const saved = document.getElementById('saved');

messenger.storage.local.get(Object.fromEntries(boxes.map(b => [b.id, false]))).then(values =>
  boxes.forEach(b => {
    b.checked = values[b.id];
  }),
);
for (const b of boxes)
  b.onchange = async () => {
    await messenger.storage.local.set({ [b.id]: b.checked });
    saved.style.visibility = 'visible';
    setTimeout(() => {
      saved.style.visibility = 'hidden';
    }, 1500);
  };
