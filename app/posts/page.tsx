"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchHomepageArticles } from "@/lib/api/articles";
import ArticleList from "@/components/articles/ArticleList";
import SearchBar from "@/components/common/SearchBar";
import CategoryFilter from "@/components/articles/CategoryFilter";
import Pagination from "@/components/common/Pagination";
// import SortDropdown from "@/components/articles/SortDropdown";d
import type { Article } from "@/types/article";

export default function HomePage() {
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || "";
  const searchQuery = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "latest";
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  const [data, setData] = useState<{
    articles: Article[];
    page: number;
    last_page: number;
    per_page: number;
    total: number;
  }>({
    articles: [],
    page: 1,
    last_page: 1,
    per_page: 5,
    total: 0,
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);

      try {
        const response = await fetchHomepageArticles({
          search: searchQuery,
          category,
          sort: sort as "latest" | "oldest" | "popular",
          page: currentPage,
          per_page: 5,
        });

        setData({
          articles: response.data || [],
          page: response.page ?? 1,
          last_page: response.last_page ?? 1,
          per_page: response.per_page ?? 5,
          total: response.total ?? 0,
        });
      } catch (err) {
        console.error(err);

        setData({
          articles: [],
          page: 1,
          last_page: 1,
          per_page: 5,
          total: 0,
        });
      }

      setIsLoading(false);
    };

    load();
  }, [searchQuery, category, sort, currentPage]);

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <h1 className="text-3xl font-semibold text-gray-800 mb-4 sm:mb-0">
            Latest Articles
          </h1>
          <SearchBar />
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <CategoryFilter selectedCategory={category} />
          {/* <SortDropdown selectedSort={sort} /> */}
        </div>

        {isLoading ? (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Loading articles...</p>
          </div>
        ) : (
          <>
            <ArticleList initialArticles={data.articles} />

            {data.last_page > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={data.page}
                  totalPages={data.last_page}
                  totalItems={data.total}
                  itemsPerPage={data.per_page}
                />
              </div>
            )}

            {data.articles.length === 0 && (
              <div className="text-center py-10">
                <p className="text-gray-500 text-lg">
                  {searchQuery || category
                    ? "No articles found matching your criteria."
                    : "No articles available at the moment."}
                </p>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
