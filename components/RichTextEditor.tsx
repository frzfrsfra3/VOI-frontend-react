"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Underline from "@tiptap/extension-underline";
import Heading from "@tiptap/extension-heading";
import { useEffect, useState } from "react";

// Toolbar component
function MenuBar({ editor }: any) {
  if (!editor) return null;

  return (
    <div className="flex gap-2 border p-2 rounded bg-gray-50 mb-2">
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`px-2 py-1 border rounded ${
          editor.isActive("bold") ? "bg-black text-white" : ""
        }`}
      >
        Bold
      </button>

      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`px-2 py-1 border rounded ${
          editor.isActive("italic") ? "bg-black text-white" : ""
        }`}
      >
        Italic
      </button>

      <button
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={`px-2 py-1 border rounded ${
          editor.isActive("underline") ? "bg-black text-white" : ""
        }`}
      >
        Underline
      </button>

      <button
        onClick={() => editor.chain().focus().setHeading({ level: 1 }).run()}
        className={`px-2 py-1 border rounded ${
          editor.isActive("heading", { level: 1 }) ? "bg-black text-white" : ""
        }`}
      >
        H1
      </button>

      <button
        onClick={() => editor.chain().focus().setHeading({ level: 2 }).run()}
        className={`px-2 py-1 border rounded ${
          editor.isActive("heading", { level: 2 }) ? "bg-black text-white" : ""
        }`}
      >
        H2
      </button>

      <button
        onClick={() => editor.chain().focus().setParagraph().run()}
        className={`px-2 py-1 border rounded ${
          editor.isActive("paragraph") ? "bg-black text-white" : ""
        }`}
      >
        Paragraph
      </button>
    </div>
  );
}

export default function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [mounted, setMounted] = useState(false);

  // prevents SSR errors
  useEffect(() => {
    setMounted(true);
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Bold,
      Italic,
      Underline,
      Heading.configure({
        levels: [1, 2, 3],
      }),
    ],
    content: value,
    immediatelyRender: false, // REQUIRED FIX FOR NEXT.JS
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  if (!mounted)
    return <div className="border p-3 rounded">Loading editor…</div>;

  return (
    <div className="border p-2 rounded">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} className="min-h-[200px] p-2" />
    </div>
  );
}
