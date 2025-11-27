"use client";

import ArticleForm from "@/components/ArticleForm";
import { ArticleService } from "@/lib/article";
import { useRouter } from "next/navigation";

export default function NewArticle() {
  const router = useRouter();

  const handleSubmit = async (data: FormData) => {
    await ArticleService.create(data);
    router.push("/articles");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">New Article</h1>
      <ArticleForm onSubmit={handleSubmit} />
    </div>
  );
}
