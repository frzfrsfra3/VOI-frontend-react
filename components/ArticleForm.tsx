"use client";

import { useState } from "react";
import RichTextEditor from "./RichTextEditor";
import UploadImage from "./UploadImage";

export default function ArticleForm({
  initialData,
  onSubmit,
}: {
  initialData?: any;
  onSubmit: (data: FormData) => Promise<void>;
}) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const form = new FormData();

    form.append("title", title);
    form.append("content", content);
    if (image) form.append("image", image);

    await onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="border p-2 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />

      <RichTextEditor value={content} onChange={setContent} />

      <UploadImage onChange={setImage} />

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Save
      </button>
    </form>
  );
}
