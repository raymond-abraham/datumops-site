---
# Copy to <slug>.en.md (and <slug>.fr.md). If a public repo is tagged "datumops-work",
# use the repo name as <slug> so the two merge. Files starting with "_" are ignored.
draft: true                 # remove to publish
title: Lead-to-won pipeline rebuild
sector: B2B software        # shown as a tag and used by the /work filters
type: build                 # audit | build | run
headline_metric: "[[number]]"   # real numbers only; leave out if you have none
headline_label: "[[what the number measures]]"
# metrics:                  # optional: up to 3 headline numbers instead of the two lines above
#   - { value: "[[n]]", label: "[[label]]" }
summary: One line on what was built.
stack: [Salesforce, Eloqua, Tableau]
repo: ""                    # optional public repo URL
confidential: true          # true → client name replaced by sector + size, repo link hidden
date: 2026-12-01
order: 1
---

## Context
Sector, company size, what they sell.

## Problem
What was broken and what it cost.

## What we did
The approach, in plain words.

## Result
The number that moved, and how it was measured.
