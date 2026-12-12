# log-viewer

Filter and search plaintext or JSON Lines logs entirely in a browser.

## Quick start

Open index.html in a modern browser. No server or install step is needed.

Select Open log to load a UTF-8 file up to 20 MB. The initial synthetic sample demonstrates the interface. Select WARN or type cache to narrow the rows. Reset clears filters. Original line numbers remain visible. Results are paginated in groups of 100.

Structured JSON lines can use level or severity. Text parsing selects the first recognized level word. Unsupported levels appear under OTHER. Search matches literal text without case sensitivity. Empty lines are skipped. Multiline traces are displayed as individual lines.

The tool uses no network calls. It displays unredacted local content as text, so avoid sharing sensitive screens. Tests require Node.js and check parsing and filtering without browser automation.

## Tests

Run `node --test test.cjs` from this folder.

