# PasteLeaf

Turn a Markdown answer from an AI chat into a document you can edit. Copy formatted text for Word, save tables for a spreadsheet or print to PDF. **One HTML file. No account, server or build.**

[Download index.html](https://github.com/uhfra/PasteLeaf/raw/refs/heads/main/index.html) · [Browse the parser](index.html) · [Help improve PasteLeaf](../../issues)

## Try it in a minute

Save the file and open it in a recent browser. The example contains a heading, a table and a list. Press **Copy formatted** and paste into a document using the destination's formatting options. If the browser denies clipboard access, copy the selected preview manually. **Print / PDF** prints just the result.

Paste plain Markdown into the left pane. For example:

```markdown
## Experiment
| Method | Score |
| --- | --- |
| Reading | 6/10 |
| Flashcards | 8/10 |
```

**Save tables** produces two tab-separated columns, including the header. Multiple tables are separated by a blank row. Cells starting with =, +, - or @ get a leading apostrophe, including negative numbers. Review untrusted data before importing. Rich copy preserves table structure but does not apply the TSV safeguard.

## Scope

Supports headings (1–4), bold, flat lists, code spans, triple-backtick blocks and rectangular pipe tables. Each ordinary line becomes a paragraph. Raw HTML is escaped. Links, images, math and unsupported syntax remain text. This is a small Markdown subset, not a DOCX writer. Formatting depends on your browser and receiving app. Input is not saved by the app. Your browser and system clipboard may retain copies.

## Contribute

Run `node --test test.mjs` with Node 22+. The parser lives in the first script in index.html. Add a failing case with invented input, then change the parser. For UI changes include browser and OS, expected output and what you observed. Never post private chat logs.

Built with Codex assistance. [MIT](LICENSE).
