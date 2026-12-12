# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>
"""A throwaway Thunderbird profile, for the scripts driving a real Thunderbird.

It holds only the made-up mailing list of docs/demo/mailbox.js and the
extension built by "make build".
"""

import json
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

PREFS = {
    # Local Folders only, without the first-run screens
    'mail.accountmanager.accounts': 'account1',
    'mail.accountmanager.defaultaccount': 'account1',
    'mail.accountmanager.localfoldersserver': 'server1',
    'mail.account.account1.server': 'server1',
    'mail.server.server1.type': 'none',
    'mail.server.server1.hostname': 'Local Folders',
    'mail.server.server1.name': 'Local Folders',
    'mail.server.server1.userName': 'nobody',
    'mail.server.server1.directory-rel': '[ProfD]Mail/Local Folders',
    'mail.provider.suppress_dialog_on_startup': True,
    'mail.shell.checkDefaultClient': False,
    'mail.spotlight.firstRunDone': True,
    'mailnews.start_page.enabled': False,
    'mailnews.start_page_override.mstone': 'ignore',
    'app.donation.eoy.version.viewed': 999,
    'app.update.disabledForTesting': True,
    'datareporting.policy.dataSubmissionPolicyBypassNotification': True,
    'datareporting.healthreport.uploadEnabled': False,
    'toolkit.telemetry.reportingpolicy.firstRun': False,
    'intl.locale.requested': 'en-US',
    # The extension, unsigned, from the profile
    'xpinstall.signatures.required': False,
    'extensions.autoDisableScopes': 0,
    'extensions.enabledScopes': 15,
    # Message list above the message, in the order received
    'mail.pane_config.dynamic': 0,
    'mail.threadpane.listview': 1,
    'mailnews.default_sort_type': 22,
    'mailnews.default_sort_order': 1,
}


def profile(path, prefs=None, layout=None):
    """Make the profile in path, with prefs added to PREFS and layout the
    xulstore.json of the main window. The package must be built."""
    mail = path / 'Mail' / 'Local Folders'
    mail.mkdir(parents=True)
    (path / 'extensions').mkdir()
    mbox = subprocess.run(['node', str(ROOT / 'docs' / 'demo' / 'mailbox.js')],
                          check=True, capture_output=True, text=True).stdout
    (mail / 'net-dev').write_text(mbox)
    shutil.copy(ROOT / 'patch-series.xpi', path / 'extensions' / 'patch-series@etik.com.xpi')
    (path / 'user.js').write_text(''.join(
        f'user_pref({json.dumps(k)}, {json.dumps(v)});\n'
        for k, v in {**PREFS, **(prefs or {})}.items()))
    if layout:
        (path / 'xulstore.json').write_text(json.dumps(
            {'chrome://messenger/content/messenger.xhtml': layout}))
