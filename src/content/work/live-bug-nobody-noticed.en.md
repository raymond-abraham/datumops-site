---
title: Finding a live bug nobody had noticed
tag: CRM audit
by: Raymond
home: true
order: 1
card: >-
  Predicted from the code, then confirmed in an email already sent to a customer.
context: >-
  A consumer marketplace sent an automated customer email through its CRM platform, Batch. It had run for months, and the person who built it had left.
problem: >-
  The team wanted to build new emails the same way, but nobody knew how this one worked.
did: >-
  We read the template line by line in Batch's templating language, mapped how it was put together, and checked each function against Batch's documentation. One date setting looked wrong, so we flagged it. We then pulled a real email that had already gone to a customer. Afterwards, we designed the new emails in Figma from the brand guidelines, used the designs to pitch them, and built them in HTML and Batch's templating language.
result: >-
  The year was missing from the legal footer, and the bug was fixed. We also found four other issues, including gaps in translations and a rule that could fail without any error. The team received a fix for each finding and a guide for building new emails.
glance: ["1 live bug found and fixed", "4 more findings", "New emails designed and built"]
---
