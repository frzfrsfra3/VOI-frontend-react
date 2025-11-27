"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCategories } from "@/redux/Slices/adminSlice";
import { RootState } from "@/redux/store";

interface Props {
  selectedCategory: string;
}

export default function CategoryFilter({ selectedCategory }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch<any>();

  const categories = useSelector(
    (state: RootState) => state.admin.categories || []
  );

  useEffect(() => {
    const token = localStorage.getItem("token");
    dispatch(fetchCategories(token));
  }, []);

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("category", value);
    } else {
      params.delete("category");
    }

    // reset page when category changes
    params.set("page", "1");

    router.push(`/posts?${params.toString()}`);
  };

  return (
    <div className="flex-1">
      <label className="block text-sm text-gray-700 font-medium mb-2">
        Category
      </label>

      <select
        value={selectedCategory || ""}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md"
      >
        <option value="">All</option>

        {categories.map((cat: any) => (
          <option value={cat.id} key={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
}
