'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getArticleById, updateArticle } from "@/lib/api/articles";
import { useAuth } from "@/hooks/useAuth";


export default function EditArticlePage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [article, setArticle] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [visibleDays, setVisibleDays] = useState<number[]>([]);
  const [image, setImage] = useState<File | null>(null);
  useEffect(() => {
    if (id && typeof id === 'string') 
    getArticleById(id).then((data) => {
      setArticle(data);
      setTitle(data.title);
      setContent(data.content);
      // setVisibleDays(data.visibility_days.map((d) => d.day_of_week));
     
    });
  }, [id]);


  const handleSubmit = async (e: any) => {
    e.preventDefault();
console.log(image)


    const payload = {
      title,
      content,
      visible_days: visibleDays,
      image
    };
  
  
    if (id && typeof id === 'string') 
    await updateArticle(id, payload);

    router.push(`/posts/${id}`);
  };

  if (!article) return <p>Loading...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1>Edit Article</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          className="border p-2 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full h-40"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
               <div>
          <label className="block font-medium mb-2">Change Image</label>

        

          {article.image_url && (
            <div className="mt-3">
              <p className="text-gray-600 text-sm">Current image:</p>
              <img
                src={article.image_url}
                className="w-40 h-auto border rounded"
              />
            </div>
          )}
        </div>

        {/* <div>
          <label className="font-semibold">Visibility Days:</label>
          <div className="grid grid-cols-7 gap-2 mt-2">
            {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((day, index) => (
              <label key={index} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={visibleDays.includes(index)}
                  onChange={() => {
                    if (visibleDays.includes(index)) {
                      setVisibleDays(visibleDays.filter((d) => d !== index));
                    } else {
                      setVisibleDays([...visibleDays, index]);
                    }
                  }}
                />
                {day}
              </label>
            ))}
          </div>
        </div> */}

        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
