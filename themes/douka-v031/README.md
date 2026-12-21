# douka 0.3.1 - Validator-friendly CSS-only fallback

Removes JavaScript, `script` tags, and all browser storage use.

- Maintains the requested styling for Archive, article metadata, lists, links, images, light background, and fade transitions.
- The color toggle uses a CSS checkbox and switches between OS default and the opposite colors. It resets on page navigation and does NOT persist choices.
- The five-line reading rail uses CSS scroll-driven animations where supported. Unsupported browsers show a static first line. No JS is used.
- Back-to-top is a plain `#page-top` link, always visible on article pages; it does not appear only after scrolling.
- The `/all/` fixed-page filter visually hides entries missing `data-published-date`, which can also hide undated regular articles.
- Google Fonts is still an external stylesheet and may cause a warning.
- Theme ID `douka-v031`; GitHub version may require a new unique theme ID.
- Visual in this file was generated with Microsoft Copilot (banner asset carried forward from prior theme development).
