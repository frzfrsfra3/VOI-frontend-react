// types/article.ts
export interface Article {
    id: number;
    title: string;
    content: string;
    // visibility_days: string[];
    author: {
      id: number;
      name: string;
    };
    image_url: string;
    comments_enabled: string | number;
    author_id: string | number;
    average_rating?: number;
    visibility_days: Array<{ day_of_week: number | string } | string>;
  }
  
export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from?: number;
  to?: number;
}