import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import apiClient from '@/services/api';
import { AxiosError } from 'axios';
import { Article } from '@/types/article';
import { Contact } from  '@/types/contact';
interface ArticleState {
  contacts: Contact[];
  loading: boolean;
  error: string | null;
}

const initialState: ArticleState = {
  
contacts:[],
  loading: false,
  error: null,
};

// ✅ Fetch articles
export const fetchArticles = createAsyncThunk<Article[], void, { rejectValue: string }>(
  'articles/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<{ data: Article[] }>('/posts');
      return response.data.data;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message ?? 'Failed to fetch articles.');
    }
  }
);
//  ✅  get my articles
export const fetchMyArticles = createAsyncThunk(
    'articles/fetchMyArticles',
    async (_, { rejectWithValue }) => {
        try {
            const response = await apiClient.get<{ data: Article[] }>('/my-posts');
            return response.data.data;
          } catch (error) {
            const err = error as AxiosError<{ message?: string }>;
            return rejectWithValue(err.response?.data?.message ?? 'Failed to fetch articles.');
          }
    }
  );

// ✅ Delete article
export const deleteArticle = createAsyncThunk<number, number, { rejectValue: string }>(
  'articles/delete',
  async (articleId, { rejectWithValue }) => {
    try {
      await apiClient.delete(`/articles/${articleId}`);
      return articleId;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message ?? 'Failed to delete article.');
    }
  }
);

// ✅ Create article
// ✅ Create article (with FormData)

export const addcontact = createAsyncThunk(
  'admin/addCategory',
  async (data: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      const res = await apiClient.post(`/contact`, data, { headers: { Authorization: `Bearer ${token}` } })
      return res.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to add Category')
    }
  }
) 

// export const createArticle = createAsyncThunk<
//   Contact,
//   FormData,
//   { rejectValue: string }
// >(
//   'contacts/create',
//   async (formData, { rejectWithValue }) => {
//     try {
//       const response = await apiClient.post<{ data: Article }>(
//         '/contact',
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       return response.data.data;
//     } catch (error) {
//       const err = error as AxiosError<{ message?: string }>;
//       return rejectWithValue(
//         err.response?.data?.message ?? 'Failed to create article.'
//       );
//     }
//   }
// );


// ✅ Update article
export const updateArticle = createAsyncThunk<
  Article,
  { articleId: number; updatedData: Partial<Article> },
  { rejectValue: string }
>(
  'articles/update',
  async ({ articleId, updatedData }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<{ data: Article }>(`/articles/${articleId}`, updatedData);
      return response.data.data;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message ?? 'Failed to update article.');
    }
  }
);

const contactSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
        // createArticle
        // .addCase(createArticle.fulfilled, (state, action) => {
        //     state.articles.unshift(action.payload); // Add to the top of the list
        // })
        .addCase(addcontact.fulfilled, (state, action) => { state.contacts.unshift(action.payload) })
     
   
  
  },
});

export default contactSlice.reducer;
