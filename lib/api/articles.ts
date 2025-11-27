import apiClient from '@/services/api';
import ApiHelper from '@/lib/apiHelper';
import { Article } from '@/types/article';

interface ApiConfig {
  params?: Record<string, unknown>;
  paramsSerializer?: (params: Record<string, unknown>) => string;
  headers?: Record<string, string>;
}

export interface HomepageFilters {
  search?: string;
  category?: string;
  sort?: 'latest' | 'oldest' | 'popular';
  page?: number;
  per_page?: number;
}
// DTO for API responses (adjusted to match your real API)
interface ArticleApiDto {
  id: number;
  title: string;
  content: string;
  author_id: number;
  author?: {
    id: number;
    name: string;
    email?: string;
    email_verified_at?: string | null;
    created_at?: string;
    updated_at?: string;
  };
  image_url: string;
  comments_enabled: string | number;
  created_at?: string;
  updated_at?: string;
  average_rating?: number | string | null;
  visibility_days?: {
    id: number;
    article_id: number;
    day_of_week: number;
    created_at: string;
    updated_at: string;
  }[];
}

// Transform API DTO to internal Article type
const transformArticle = (apiData: ArticleApiDto): Article => ({
  id: apiData.id,
  title: apiData.title,
  content: apiData.content,
  author_id: apiData.author_id,
  comments_enabled: apiData.comments_enabled,
  image_url: apiData.image_url ?? null,
  visibility_days: Array.isArray(apiData.visibility_days)
    ? apiData.visibility_days.map(v => ({ day_of_week: v.day_of_week }))
    : [],
  author: apiData.author || { id: 0, name: 'Unknown' },
  average_rating: typeof apiData.average_rating === 'string'
    ? parseFloat(apiData.average_rating)
    : apiData.average_rating ?? undefined,
});

// Generic API helper
const api = {
  get: async <T>(url: string, config?: ApiConfig): Promise<T> => {
    try {
      const response = await apiClient.get<T>(url, config);
      return response.data;
    } catch (error) {
      try {
        const data = await ApiHelper.get<T>(url, config?.params);
        return data;
      } catch {
        throw error;
      }
    }
  },
  put: async <T>(url: string, data?: object, config?: ApiConfig): Promise<T> => {
    try {
      const response = await apiClient.put<T>(url, data, config);
      return response.data;
    } catch (error) {
      try {
        const result = await ApiHelper.put<T>(url, data);
        return result;
      } catch {
        throw error;
      }
    }
  },
  
  post: async <T>(url: string, data?: object, config?: ApiConfig): Promise<T> => {
    try {
      const response = await apiClient.post<T>(url, data, config);
      return response.data;
    } catch (error) {
      try {
        const result = await ApiHelper.post<T>(url, data);
        return result;
      } catch {
        throw error;
      }
    }
  }
};

// API methods

export const fetchArticles = async (searchQuery = ''): Promise<Article[]> => {
  try {
    const config: ApiConfig = {
      params: {
        search: searchQuery.trim() || undefined
      },
      paramsSerializer: (params) => {
        const result = new URLSearchParams();
        for (const [key, value] of Object.entries(params)) {
          if (value !== undefined) result.append(key, String(value));
        }
        return result.toString();
      }
    };

    const response = await api.get<{ data: ArticleApiDto[] }>('/posts', config);
    return response.data.map(transformArticle);
  } catch (error) {
    console.error('[API] Error fetching articles:', error);
    throw error;
  }
};
// export async function getRelatedArticles(id: string | number) {
//   const res =  await api.get<{ data: ArticleApiDto }>(`/articles/${id}/related`);
//   // const data = await res.json();
//   // return data.data;
//   return res.data.map(transformArticle);
// }
export async function getRelatedArticles(id: string | number) {
  const res = await api.get<ArticleApiDto[]>(`/articles/${id}/related`);
  console.log("RELATED RAW →", res.data);

  return res.data.map(transformArticle);
}
export async function updateArticle(id: number | string, data: any) {
  const res = await api.put(`/articles/${id}`, data);
  return res.data;
}



// export const fetchHomepageArticles = async (filters: HomepageFilters = {}): Promise<{
//   data: Article[];
//   meta: {
//     current_page: number;
//     last_page: number;
//     per_page: number;
//     total: number;
//   };
// }> => {
//   try {
//     const config: ApiConfig = {
//       params: {
//         search: filters.search?.trim() || undefined,
//         category: filters.category || undefined,
//         sort: filters.sort || 'latest',
//         page: filters.page || 1,
//         per_page: filters.per_page || 10
//       },
//       paramsSerializer: (params) => {
//         const result = new URLSearchParams();
//         for (const [key, value] of Object.entries(params)) {
//           if (value !== undefined) result.append(key, String(value));
//         }
//         return result.toString();
//       }
//     };

//     const response = await api.get<{ data: ArticleApiDto[] }>('/articleshomepage', config);
    
//     return {
//       data: response.data.data.map(transformArticle),
//       meta: response.data.meta
//     };
//   } catch (error) {
//     console.error('[API] Error fetching homepage articles:', error);
//     throw error;
//   }
// };
// في lib/api/articles.ts
export const fetchHomepageArticles = async (filters = {}) => {
  try {
    const config = {
      params: {
        search: filters.search || undefined,
        category: filters.category || undefined,
        sort: filters.sort || "latest",
        page: filters.page || 1,
        per_page: filters.per_page || 5,
      },
      paramsSerializer: (params) => {
        const p = new URLSearchParams();
        Object.entries(params).forEach(([k, v]) => {
          if (v !== undefined) p.append(k, v);
        });
        return p.toString();
      },
    };

    const response = await api.get(
      "http://127.0.0.1:8000/api/articleshomepage",
      config
    );

    return {
      data: response.data.data || [],
      page: response.data.page,
      last_page: response.data.last_page,
      per_page: response.data.per_page,
      total: response.data.total,
    };
  } catch (error) {
    console.error("API error:", error);
    return {
      data: [],
      page: 1,
      last_page: 1,
      per_page: 5,
      total: 0,
    };
  }
};


export const fetchUserArticles = async (): Promise<Article[]> => {
  try {
    const response = await api.get<{ data: ArticleApiDto[] }>('/my-posts');
    return response.data.map(transformArticle);
  } catch (error) {
    console.error('[API] Error fetching user articles:', error);
    throw error;
  }
};

export const getArticleById = async (id: string): Promise<Article> => {
  try {
    const response = await api.get<{ data: ArticleApiDto }>(`/articles/${id}`);
    return transformArticle(response.data);
  } catch (error) {
    console.error(`[API] Error fetching article ${id}:`, error);
    throw error;
  }
};

export const createArticle = async (data: {
  title: string;
  content: string;
  visible_days?: number[];
}): Promise<Article> => {
  try {
    const response = await api.post<{ data: ArticleApiDto }>('/articles', data);
    return transformArticle(response.data);
  } catch (error) {
    console.error('[API] Error creating article:', error);
    throw error;
  }
};

export const rateArticle = async (articleId: string, rating: number): Promise<void> => {
  try {
    await api.post<void>(`/articles/${articleId}/rate`, { rating });
  } catch (error) {
    console.error(`[API] Error rating article ${articleId}:`, error);
    throw error;
  }
};
