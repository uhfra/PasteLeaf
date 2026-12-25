# PasteLeaf

Turn a Markdown answer from an AI chat into a document you can edit. Copy formatted text for Word, save tables for a spreadsheet or print to PDF. **One HTML file. No account, server or build.**

[**Try PasteLeaf in your browser**](https://uhfra.github.io/PasteLeaf/) · [Download index.html](https://github.com/uhfra/PasteLeaf/raw/refs/heads/main/index.html) · [Browse the parser](index.html) · [Help improve PasteLeaf](https://github.com/uhfra/PasteLeaf/issues)

## Try it in a minute

Open the demo above, or save index.html and open it locally for offline use. The example contains a heading, a table and a list. Press **Copy formatted** and paste into a document using the destination's formatting options. If the browser denies clipboard access, copy the selected preview manually. **Print / PDF** prints just the result.

Paste plain Markdown into the left pane. For example:

```markdown
## Experiment
| Method | Score |
| --- | --- |
| Reading | 6/10 |
| Flashcards | 8/10 |
```

**Copy tables** puts just the tables on the clipboard for pasting into a spreadsheet. If clipboard access is blocked, use **Save tables (.tsv)** to download the same data. In this example both options produce two tab-separated columns, including the header. Multiple tables are separated by a blank row. Cells starting with =, +, - or @ get a leading apostrophe, including negative numbers. Review untrusted data before importing. Rich copy preserves table structure but does not apply the TSV safeguard.

## Scope

Supports headings (1–4), bold, flat lists, code spans, triple-backtick blocks and rectangular pipe tables. Each ordinary line becomes a paragraph. Raw HTML is escaped. Links, images, math and unsupported syntax remain text. This is a small Markdown subset, not a DOCX writer. Formatting depends on your browser and receiving app. Input is not saved by the app. Your browser and system clipboard may retain copies.

## Contribute

[Start with ordered lists](https://github.com/uhfra/PasteLeaf/issues/1) or [improve spreadsheet copying](https://github.com/uhfra/PasteLeaf/issues/2).

Run `node --test test.mjs` with Node 22+. The parser lives in the first script in index.html. Add a failing case with invented input, then change the parser. For UI changes include browser and OS, expected output and what you observed. Never post private chat logs.

Built with Codex assistance. [MIT](LICENSE).
