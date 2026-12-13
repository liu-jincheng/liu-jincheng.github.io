---
title: Can a reviewer find the source?
date: 2026-05-26
excerpt: Four design decisions for an AI-assisted audit workflow.
---
Imagine a draft memo that says a contract ends in December. A reviewer needs to know whether the system read a termination clause, a renewal option or just the date in a footer. A fluent sentence tells them very little.

## Keep the original in view

When I design a document workflow, I want each extracted value to carry a route back to the page it came from. A scanned table with a low-confidence cell deserves a second look before an error travels into a calculation.

## Separate checks from interpretation

A program can flag a missing date or add up a column. Deciding whether a contractual condition matters requires the surrounding text. I use retrieval to bring that passage and relevant guidance into view together.

## Draft with the gaps intact

A useful first draft can contain an open question. If the contract mentions an amendment that is missing from the file, the reviewer should see that gap exactly where it affects the analysis.

## Make the handoff explicit

The last step belongs to the reviewer. I want them to see the source, the proposed wording and what changed after their review. That is the test I would use to judge the workflow.
