# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright (C) 2026 Baptiste Le Duc <baptiste.leduc@etik.com>

FROM debian:trixie-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends make nodejs npm node-jsdom zip thunderbird python3 \
    && rm -rf /var/lib/apt/lists/* \
    && npm install -g prettier@3.10.2 \
    && npm cache clean --force
