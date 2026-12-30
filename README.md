# Project Infinity

[Library](https://projectinfty.github.io/) and [Adventure Log](https://projectinfty.github.io/dashboard/).

## Update a note

1. Open `src/pages/library/cs50x/week-0.md` and edit the Markdown. For a new week, create a sibling Markdown file with the same layout and course fields, then change its title and body.
2. Link a new note from “My notes” in `src/pages/library/cs50x.astro`. The filename supplies the URL. For example, `week-1.md` becomes `/library/cs50x/week-1/`.
3. To add a new resource, create its library page and link it under its subject in `src/pages/index.astro`. Credit the source on the resource page. Review course sharing rules and attribution before adding material.

## Update the Log

Edit `src/data/log.json`. Each resource has a title, kind, stage and list of artifacts. Optional progress uses `label`, `done` and `total`. On completion, add a `finished` date in YYYY-MM-DD format. Add `notes` and `repo` URLs to show their icons on the stamp. For a confirmed study day, add its YYYY-MM-DD key to `studyDays` with an array of the resource titles studied that day. The calendar uses the most recent thirteen weeks at build time.

## Preview and publish

From this repository, use Node 26 and run `npm ci` on a fresh checkout. Run `npm run dev` to preview edits locally. Run `npm run build` to check the production pages.

Review `git status` and `git diff`. Stage the files you intend to publish with `git add <paths>`, review `git diff --cached`, commit with `git commit -m "Describe the update"`, then run `git push origin main`. The [publication workflow](https://github.com/projectinfty/projectinfty.github.io/actions) builds the site and deploys it to GitHub Pages. Files in `.local/` are private design previews.
