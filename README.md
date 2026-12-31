# Project Infinity

[Library](https://projectinfty.github.io/) · [Adventure Log](https://projectinfty.github.io/dashboard/)

## Add a week or chapter

Write once in `src/notes/<slug>/<unit>.md`, for example `src/notes/cs50x/week-1.md`.

```markdown
---
title: "Week 1: C"
draft: true
studyDays: []
---

## First section

### A closer look
```

Use lowercase hyphenated filenames. Notes sort numerically by filename. The outline uses second- and third-level headings. The URL is `/library/<slug>/<unit>/`.

Drafts appear locally in the course listing. Remove `draft: true` after reviewing content and attribution to include the page in production and the Log. A committed draft is readable on public GitHub. Keep private work outside the repository.

## Add a resource

Add one entry to `resources` in [log.json](src/data/log.json) with `slug`, `subject`, `title`, `kind`, `credit` and `source`. The slug matches the notes folder. The catalog and resource page are generated. Use `related` for additional subjects, `repo` for a companion repository, and `artifacts` for projects. For a series, list each unit’s group, title and source under `units`. See Google Machine Learning for an example.

Set `active: true` to start before publishing a note. Otherwise the first published note starts the Log entry. Optional `stage` overrides the latest note. Use `progress` with label, done and total for a meter. Add a confirmed `finished` date and optional `repo` for the completion stamp.

## Footprints

Record confirmed dates in a note, e.g. `studyDays: ["2026-12-28", "2026-12-29"]`. For study without a note, add a date and resource titles to the top-level `studyDays` map in log.json. Each resource counts once per day. The calendar shows 13 weeks through today. Dates become public with the note or log.

## Preview and publish

Use Node 26 and run `npm ci` on a fresh checkout. Run `npm run dev` for local preview and `npm run build` to verify production pages. Review `git status` and `git diff`, stage selected files, and review `git diff --cached`. A push to main triggers [GitHub Pages deployment](https://github.com/projectinfty/projectinfty.github.io/actions). Sample data in .local/ is dev-only.
