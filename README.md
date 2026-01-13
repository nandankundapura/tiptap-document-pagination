📝 Tiptap Document Editor with Real-Time Pagination
Overview

This project implements a Tiptap-based rich text editor with real-time visual pagination, designed to help users draft legal documents while clearly seeing page boundaries as they type.

The goal is to mirror the Google Docs / Microsoft Word web experience, where documents are edited in a continuous flow but displayed with distinct page frames that match printed output.

This is especially important for legal workflows, where users must understand what content appears on Page 1 vs Page 2 before submission.

✨ Key Features

Single editable editor

Real-time page boundaries

US Letter size (8.5" × 11")

Standard 1-inch margins

Pages appear dynamically as content grows

Pages collapse when content is removed

Supports paragraphs, headings, bold/italic, lists

Stable cursor behavior (no broken selection or typing issues)

📄 Pagination Approach
Core Idea

Tiptap (and ProseMirror) use a continuous document model.
There is no built-in concept of “pages” in the editor state.

Instead of forcing hard page breaks—which causes cursor instability and selection bugs—this project implements visual pagination using page frames layered behind a single continuous editor.

This is the same architectural approach used by Google Docs (web).

How Pagination Works

The editor remains one continuous editable document

The rendered editor content height is measured (scrollHeight)

Based on the printable page height (US Letter minus margins), the required number of pages is calculated

Visual page frames are rendered vertically behind the editor

As content grows or shrinks, page frames update in real time

This ensures:

Accurate page visualization

Stable typing and cursor behavior

Print output matches what the user sees

🧠 Why This Design Was Chosen
Why not true page-based editing?

True page-based editing (where content is split into multiple editable DOMs) is extremely complex and introduces serious issues:

Broken cursor movement

Incorrect text selection

Undo/redo instability

IME and keyboard input bugs

Tiptap and ProseMirror are not designed for this model.

Instead, this implementation prioritizes:

Correctness

Stability

Print accuracy

This aligns with production-grade web editors.

🧪 Handling Edge Cases

Long paragraphs: Flow naturally across page boundaries

Editing in the middle of the document: Pages reflow correctly

Deleting content: Extra pages are removed automatically

Mixed formatting: Page calculations adapt to varying line heights

📐 Page Dimensions

Paper size: US Letter

Page height: 1122px

Page width: 794px

Margins: 72px (1 inch) top & bottom

Pagination is calculated using content height only, not visual gaps

🛠️ Tech Stack

Next.js (App Router)

Tiptap

ProseMirror

CSS for layout & page frames

No backend is required for pagination logic.

🚧 Known Limitations (Intentional)

The editor is continuous internally (by design)

Cursor may visually cross page boundaries at exact breakpoints
(this is a known browser limitation and matches Google Docs web behavior)

Header/footer editing is not implemented (visual-only frames)

These trade-offs are intentional to preserve editor stability.

🔮 Future Improvements

With more time, the following could be added:

Header and footer customization

Page numbers as editable regions

Print / PDF export

Tables with improved page-break handling

Performance optimizations for very large documents

🧩 Project Structure
app/
├── layout.tsx
├── page.tsx
├── globals.css

components/
├── EditorFrame.tsx

✅ Summary

This project demonstrates a production-safe approach to pagination in a rich text editor:

Visual page boundaries

Accurate print representation

Stable editing experience

Clear explanation of trade-offs

It solves a real-world legal drafting problem while respecting the constraints of modern web editors.