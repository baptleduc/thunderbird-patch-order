// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>
function show(text) {
  document.getElementById('status').textContent = text;
}

const nameOf = author => author.replace(/\s*<[^>]*>\s*$/, '').replace(/^"|"$/g, '') || author;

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

  await loadReplies(series);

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

    // Review tags, once per person; on the cover they cover the series
    const seen = new Set();
    const tags = p.tags.filter(t => !seen.has(t.type + t.name) && seen.add(t.type + t.name));
    if (tags.length) {
      const byType = {};
      for (const t of tags) (byType[t.type] = byType[t.type] || []).push(t.name);
      const li = document.createElement('li');
      li.className = 'tags';
      li.textContent =
        Object.entries(byType)
          .map(([t, n]) => `${t}: ${n.join(', ')}`)
          .join(' · ') + (p.n === 0 ? '  (whole series)' : '');
      ol.appendChild(li);
    }

    // As b4 does, nest the replies by In-Reply-To. A reply whose parent is
    // not listed hangs under the patch.
    const ids = new Set(p.replies.map(r => r.headerMessageId));
    const tree = (parentId, depth) => {
      for (const r of p.replies) {
        const parent = ids.has(r.parent) ? r.parent : p.msg.headerMessageId;
        if (parent !== parentId) continue;
        row(r, `↳ ${nameOf(r.author)} · ${new Date(r.date).toLocaleString()}`, 'reply', depth);
        tree(r.headerMessageId, depth + 1);
      }
    };
    tree(p.msg.headerMessageId, 1);
  }
}

main().catch(e => show(`Error: ${e.message}`));
