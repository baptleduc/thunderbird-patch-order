// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>
function show(text) {
  document.getElementById('status').textContent = text;
}

async function main() {
  const [tab] = await messenger.tabs.query({ active: true, currentWindow: true });
  const sel = await displayedMessage(tab);
  if (!sel) return show('No message displayed.');

  const series = await findSeries(sel);
  const { patches } = series;
  if (!patches.length) return show('Not a patch series.');

  const total = Math.max(...patches.map(p => p.total));
  const missing = [];
  for (let i = 1; i <= total; i++) if (!patches.some(p => p.n === i)) missing.push(i);
  const count = patches.length;
  show(
    `${count} message${count > 1 ? 's' : ''}` +
      (missing.length ? ` (missing: ${missing.join(', ')})` : ''),
  );

  const ol = document.getElementById('list');
  const row = (msg, text, cls, depth) => {
    const li = document.createElement('li');
    li.className =
      cls +
      (msg.headerMessageId === sel.headerMessageId ? ' current' : '') +
      (msg.read ? '' : ' unread');
    li.style.paddingLeft = `${8 + 20 * depth}px`;
    li.title = msg.subject;
    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = text;
    li.appendChild(label);
    li.onclick = async () => {
      await openMessage(tab, msg.id);
      window.close();
    };
    ol.appendChild(li);
    return li;
  };

  for (const p of patches) {
    row(p.msg, p.msg.subject, 'patch', 0);
  }
}

main().catch(e => show(`Error: ${e.message}`));
