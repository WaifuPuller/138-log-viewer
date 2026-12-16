# Log Viewer — Private, Offline Browser Log Exploration

[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow)](logs.js) [![MIT License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**Log Viewer** opens a UTF-8 plaintext or JSON Lines log **directly in your browser**, colors recognized severity levels, filters by level, searches text literally (case-insensitive), highlights the first match in each visible row and pages results 100 at a time. It needs **no installation, build system, backend, cloud API or upload**. This is a local inspection aid, **not a live log tail, real-time aggregator, alerting system or secure redaction utility**.

<details><summary>Mobile preview — synthetic log entries</summary>

![Five synthetic color-coded log entries in the responsive viewer](mobile.png)

</details>

## Quick start

1. Clone or download the repository (GitHub access is required while it is private).
2. Open **`index.html`** directly in a modern browser.
3. The included five-line **synthetic example** loads automatically. Choose **WARN** or search for `cache`.
4. Click **Open log**, choose a local UTF-8 text file (maximum **20,000,000 bytes**), and inspect the new rows.

No network requests or server startup are performed by this implementation. A file selected with the picker is read using the browser's File API. You do not need Node.js to *use* the viewer, but Node.js is required to run its unit tests.

## Supported formats and behavior

| Source | Interpretation |
| --- | --- |
| `INFO Service ready` | First recognized whole-word severity in the text |
| `09:41:05 WARN Cache expired` | `WARN` level, original line retained |
| `[WARNING] Retry queued` | `WARNING` normalized to `WARN` |
| `{"level":"error","msg":"failed"}` | JSONL `level` overrides text detection; displays the full original line |
| `{"severity":"DEBUG","message":"trace"}` | JSONL `severity` is recognized when `level` is absent |
| Unknown/malformed JSON-like text | Raw text displayed, level `OTHER` when no recognized level occurs |

Recognized levels are **TRACE, DEBUG, INFO, WARN, ERROR and FATAL**; other values become **OTHER**. Empty/whitespace-only lines are skipped; retained entries keep **1-based physical source line numbers**. Windows CRLF and CR line endings as well as Unix LF are accepted.

Search checks the full **original line**, including timestamps and JSON fields; it does **not** parse query expressions or perform regex matching. Severity filtering and search combine with **AND**. Clicking Reset clears filters but keeps the current file; clicking Example reloads synthetic data. Previous and Next browse **100 matching rows per page**. Search highlighting marks only the **first** matching substring in each rendered line.

## Actual processing architecture

```mermaid
flowchart TD
    A["Open index.html locally"] --> B["Load logs.js and synthetic sample"]
    C["Open log file: File API"] --> D["Reject file >20,000,000 bytes"]
    D --> E["Decode UTF-8 strictly; reject NUL"]
    B --> F["parseLogs: split lines, infer level, preserve raw line number"]
    E --> F
    F --> G["In-memory rows array"]
    G --> H["filterLogs: level + literal case-insensitive substring"]
    H --> I["Slice 100 rows for page"]
    I --> J["Render textContent and highlighted match"]
    J --> K["Search / level / page controls refresh view"]
```

The project contains `index.html` (responsive interface, File API and DOM rendering), `logs.js` (pure parse/filter functions), `test.cjs` (Node built-in test runner), `mobile.png` (synthetic screenshot), and `.gitignore`. No package.json, dependency manifest, web server or environment variables are needed.

## Testing

With **Node.js** installed, run from the repository root:

```sh
node --test test.cjs
```

Six tests check normalized severities and line numbers, literal filtering, unknown levels, inline-script syntax compilation, malformed JSON level handling and text containing markup. **The tests were reviewed statically, not executed during this audit.** Browser file-picker, responsiveness and memory behavior were not tested by automation, and no CI workflow was present.

## Privacy, reliability and limits

- Files remain **inside the browser's local page context**; this implementation does not intentionally send them to a server. However, it **displays raw sensitive log content without redaction**. Avoid screen sharing, screenshots and untrusted browser extensions when viewing secrets or personal data.
- Rendered log contents use **`textContent`**, not unsafe HTML insertion; search highlights use DOM text nodes. This reduces script-injection risk from log lines.
- File decoding is **strict UTF-8** and rejects NUL characters. Invalid bytes and binary logs cannot be imported without conversion. The selected file is refused when larger than **20 million bytes**.
- The entire input string, split lines, parsed rows and filtered list are retained in browser memory. Many short lines in a permitted-size file can still cause slow parsing/rendering, even though only 100 rows are rendered per page.
- JSONL records are **not validated as full log schemas**; structured fields other than `level`/`severity` are left in the original string. Multiline stack traces appear as independent rows.
- If opening a new file fails, the **previous log remains visible**, alongside an error message. Always check the displayed filename/source before drawing conclusions.
- The search matches literal substrings, not regular expressions, date ranges or advanced query syntax; no file watching, auto-refresh, log rotation or streaming is provided.
- A successful display does **not** certify that logging is complete, error-free or devoid of sensitive information.

## Contributing

Provide short synthetic/reduced logs, browser version and expected severity/search result. Useful future improvements include large-file streaming, accessible virtual scrolling, optional local redaction and browser end-to-end tests.

## License

MIT © 2026 Aaditya Singh. See [LICENSE](LICENSE).
