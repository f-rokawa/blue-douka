# douka v0.3.2 (CSS-only)
- Theme ID douka-v032; built as a fresh scaffold because the user's manually corrected v0.3.1 HTML was not available in this session.
- Base type 15px, headings adjusted, metadata 14px, tags prefixed #, back-to-top ▲.
- Archive rule targets exact known home/about URLs on blue-douka. If Tomos emits another URL shape, adjust selectors.
- Tags are visually normalized to remove bullets and excerpts; dates appear ONLY if Tomos emits `data-published-date` on entries. CSS cannot generate a missing publish date.
- Recent posts excerpt styling applies ONLY if `list.latest_pages` already contains excerpt paragraphs. Otherwise a Tomos generator change is necessary; do not mistake this ZIP for implementing missing metadata.
- This theme has no JavaScript or browser Storage. Manual dark mode resets on navigation.
- A Google Fonts @import may remain a Validator warning.
- Visual in this file was generated with Microsoft Copilot (reused banner image from prior theme).
