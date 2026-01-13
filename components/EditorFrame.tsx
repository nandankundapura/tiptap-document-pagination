'use client'

import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableHeader } from '@tiptap/extension-table-header'
import { TableCell } from '@tiptap/extension-table-cell'
import TextAlign from '@tiptap/extension-text-align'
import Underline from '@tiptap/extension-underline'
import { useEffect, useRef, useState } from 'react'

const PAGE_HEIGHT = 1122 // A4 height (px @ 96 DPI)

export default function EditorFrame() {
  const [pages, setPages] = useState(1)
  const pagesRef = useRef(1)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,

      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),

      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: '<p>Start typing your document…</p>',
    immediatelyRender: false,
  })

  /* ---------- Pagination Logic ---------- */
  useEffect(() => {
    if (!editor) return

    const updatePages = () => {
      const el = document.querySelector('.ProseMirror') as HTMLElement | null
      if (!el) return

      const requiredPages = Math.max(
        1,
        Math.ceil(el.scrollHeight / PAGE_HEIGHT)
      )

      if (requiredPages !== pagesRef.current) {
        pagesRef.current = requiredPages
        setPages(requiredPages)
      }
    }

    editor.on('update', updatePages)
    updatePages()

    return () => {
      editor.off('update', updatePages)
    }
  }, [editor])

  if (!editor) return null

  return (
    <div className="app-root">
      <div className="frame-root">

        {/* ---------- TOOLBAR ---------- */}
        <div className="toolbar">
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={editor.isActive('bold') ? 'active' : ''}
          >
            Bold
          </button>

          <button
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            className={editor.isActive('heading', { level: 1 }) ? 'active' : ''}
          >
            H1
          </button>

          <button
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className={editor.isActive('heading', { level: 2 }) ? 'active' : ''}
          >
            H2
          </button>

          <button
            onClick={() =>
              editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
            }
          >
            Table
          </button>
        </div>

        {/* ---------- PAGE STACK ---------- */}
        <div className="page-stack">

          {/* Page backgrounds */}
          {Array.from({ length: pages }).map((_, i) => (
            <div className="page-frame" key={i}>
              <div className="page-number">{i + 1}</div>
            </div>
          ))}

          {/* Continuous editor overlay */}
          <div className="editor-layer">
            <EditorContent editor={editor} />
          </div>

        </div>
      </div>
    </div>
  )
}
