---
title: Why your CRM and your reports never agree
date: 2026-12-08
summary: When marketing, sales and finance each count leads differently, the problem is rarely the dashboard. It is the definitions underneath.
tags: [crm, reporting]
---

Every growing team hits the same meeting. Marketing says it sent 400 qualified leads last month. Sales says it got 250. Finance has a third number. Someone opens a spreadsheet and the next hour goes on reconciling.

The dashboard usually takes the blame. It is rarely the cause.

## Where the numbers split

In most setups a lead passes through at least three systems: the form or ad platform that captures it, the marketing automation tool that scores and nurtures it, and the CRM where sales works it. Each one has its own idea of what a "qualified lead" is.

The gaps tend to come from a handful of places:

- **Status fields that sync one way.** The automation tool marks a lead as qualified, but the CRM never receives the update, or receives it under a different picklist value.
- **Duplicates.** The same person fills in two forms, gets two records, and is counted twice on one side and once on the other.
- **Timing.** One report counts leads by the date they were created, another by the date they became qualified.
- **Silent rules.** A filter added two years ago excludes a region or a lead source, and nobody remembers why.

## How to find the leak

Pick one month and one definition, for example "marketing-qualified lead", and trace a sample of 20 to 50 records end to end. For each one, check the value in every system it passed through. Patterns show up quickly: a picklist value that maps to nothing, a sync that fails on one record type, a report filter that drops a lead source.

Then write the definition down in one place, with the exact field and value that decides it in each system. That document is worth more than any new dashboard.

## What changes once it is fixed

Teams stop arguing about the number and start arguing about what to do with it, which is the meeting you actually wanted.

If you want someone to run this trace for you, it is the first thing we do in a [CRM audit](/audit).
