# log-viewer

Filter and search plaintext or JSON Lines logs entirely in a browser.

## Quick start

Open index.html in a modern browser. No server or install step is needed.

Select Open log to load a UTF-8 file up to 20 MB. The initial synthetic sample demonstrates the interface. Select WARN or type cache to narrow the rows. Reset clears filters. Original line numbers remain visible. Results are paginated in groups of 100.

Structured JSON lines can use level or severity. Text parsing selects the first recognized level word. Unsupported levels appear under OTHER. Search matches literal text without case sensitivity. Empty lines are skipped. Multiline traces are displayed as individual lines.

The tool uses no network calls. It displays unredacted local content as text, so avoid sharing sensitive screens. Tests require Node.js and check parsing and filtering without browser automation.

## Tests

Run `node --test test.cjs` from this folder.


## Inspecting a file

Tab to Open log and press Enter to choose a file. The viewer highlights the first literal match on each visible line. Choose a severity to narrow those results further. Paging reuses the current matches. Reset returns to the first page of the current file, while Example discards the loaded data and reloads the synthetic rows.

A read error leaves the previous log on screen. Check the displayed filename before interpreting results. For invalid encodings, convert a copy to UTF-8. The viewer rejects files containing a NUL and keeps the entire parsed log in memory. Very large numbers of short lines can slow the browser.

<details>
<summary>Mobile layout with synthetic log lines</summary>

![Log viewer showing five color-coded entries and the file and filter controls](mobile.png)
</details>
