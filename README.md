# CivilsBrief — Daily UPSC Current Affairs Research & 30-Q Mock Series

A zero-dependency, full-stack Node.js web app built for UPSC Civil Services aspirants that:

1. **Discovers daily current affairs** from multiple authoritative sources (**The Hindu**, **PIB**, **Indian Express**, **Down To Earth**, plus custom RSS feeds) via a live backend RSS/Atom aggregator (`/api/discover`).
2. **Synthesizes final UPSC-ready research notes** mapped to **GS-I / GS-II / GS-III / GS-IV**, with multi-source breakdowns, **Prelims Pointers & Traps**, **Mains Answer Frameworks & Practice Questions**, and **Static Syllabus linkages**.
3. **Provides a Daily Current Affairs Mock Test Series (30 Questions each, strictly CA only)** styled on actual UPSC Prelims patterns (`Statement-I & II`, `How Many Correct`, `Match / Pairs`, `Conceptual MCQ`) with `+2 / −0.66` negative marking, 36-minute timer, elimination strike-out tool, keyboard shortcuts, question palette, detailed analytics, and revision queue.

## Run Locally

Requires Node.js 18+ (no `npm install` needed).

```bash
npm start
```

Then open **http://127.0.0.1:3000** in your browser.

## Features

- **Final Briefs Desk**: 18 curated multi-source UPSC briefs ready out-of-the-box, plus live RSS synthesized briefs when you click **Sync Live Feeds**. Full filtering by GS Paper, Subject, Source, Priority, Status, and instant search.
- **Discovery Wire**: Live feed status grid, relevance-scored headlines, **Auto-Promote Top 3**, and a **Custom Article Analyzer** modal (`POST /api/synthesize`).
- **Daily Mock Test Series (90 Total CA Questions)**:
  - **Day 1** — 30 Qs (Flagship Policies & Governance)
  - **Day 2** — 30 Qs (Economy, Environment & Science Wire)
  - **Day 3** — 30 Qs (Deep Prelims Traps & Multi-Source Revision)
  - **Generate Fresh 30-Q CA Mock** button for randomized daily practice
  - One-click **Re-attempt Wrong & Skipped** and automatic **Missed CA MCQs** vault syncing.
- **Revision Vault & Progress**: Bookmarks, auto-saved personal notes, Markdown export, Printable PDF digest, SVG score-trend graph, GS coverage bars, custom RSS feed manager, and JSON backup.
