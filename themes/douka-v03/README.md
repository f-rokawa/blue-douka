# douka v0.3 GitHub theme

Theme ID: `douka-v03` (new ID because GitHub version does not overwrite existing themes).

## Changes
- Home/Archive date followed by title, max listing width 560px, dates left as YYYY-MM-DD.
- `/all/` Archive hides entries without `data-published-date` (visual hiding only; undated ordinary posts would also be hidden).
- Article title left, date then tags right in header.
- Markdown bullets use en dash; numbered lists use 01, 02, 03.
- Links #68899E, subtle underline only within article prose.
- Article images max 600px, centered, no rounded corners.
- Light background #FAFAF8, dark palette, manual sun/moon toggle using localStorage.
- Cross-document fade (0.25s, supported browsers only).
- Five-line reading rail (current segment emphasized) and back-to-top button on article pages.

## Notes
- Requires Tomos 0.6.2 baseline (based on prior working package).
- Google Fonts are loaded externally, so validator may report a warning.
- Manual theme and reading rail require `assets/interactions.js`. Validator/browser policies may restrict JavaScript; test after upload.
- `page.date` comes from Front Matter; incorrect Obsidian date formats should be fixed in the article, not Theme.
- Do not delete existing installed theme before verification.
- Original seascape asset supplied/generated during previous douka development. Visual in this file was generated with Microsoft Copilot.
