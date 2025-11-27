import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import apiClient from '../../services/api'



// === USERS ===
export const fetchUsers = createAsyncThunk('admin/fetchUsers', async (token: string) => {
  const res = await apiClient.get(`/admin/users`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data.data
})

export const changeUserRole = createAsyncThunk(
  'admin/changeUserRole',
  async ({ id, role }: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      await apiClient.post(`/admin/users/${id}/assign-role`, { role }, { headers: { Authorization: `Bearer ${token}` } })
      return { id, role }
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to update role')
    }
  }
)

// === SUBSCRIPTIONS ===
export const fetchSubscriptions = createAsyncThunk('admin/fetchSubscriptions', async (token: string) => {
  const res = await apiClient.get(`/admin/subscriptions`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data
})

export const addSubscription = createAsyncThunk(
  'admin/addSubscription',
  async ({ userId, magazineId }: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      const res = await apiClient.post(`/admin/subscriptions`, { userId, magazineId }, { headers: { Authorization: `Bearer ${token}` } })
      return res.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to add subscription')
    }
  }
)

export const deleteSubscription = createAsyncThunk(
  'admin/deleteSubscription',
  async (id: number, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      await apiClient.delete(`/admin/subscriptions/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      return id
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to delete subscription')
    }
  }
)

// === COMMENTS ===
export const fetchComments = createAsyncThunk('admin/fetchComments', async (token: string) => {
  const res = await apiClient.get(`/admin/comments`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data.data
})

export const deleteComment = createAsyncThunk(
  'admin/deleteComment',
  async (id: number, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      await apiClient.delete(`/admin/comments/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      return id
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to delete comment')
    }
  }
)
export const markcommentasapproved = createAsyncThunk(
  'admin/markcommentasapproved',
  async ({ id, approved }: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      await apiClient.post(`/admin/comments/${id}/approve`, { approved }, { headers: { Authorization: `Bearer ${token}` } })
      return { id, approved }
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to update role')
    }
  }
)

// === MAGAZINES ===
export const fetchMagazines = createAsyncThunk('admin/fetchMagazines', async (token: string) => {
  const res = await apiClient.get(`/admin/articles`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data.data
})

export const addCategory = createAsyncThunk(
  'admin/addCategory',
  async (data: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      const res = await apiClient.post(`/admin/categories`, data, { headers: { Authorization: `Bearer ${token}` } })
      return res.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to add Category')
    }
  }
)

export const updateCategory = createAsyncThunk(
  'admin/updateCategory',
  async ({ id, data }: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      const res = await apiClient.put(`/admin/categories/${id}`, data, { headers: { Authorization: `Bearer ${token}` } })
      return res.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to update Category')
    }
  }
)

export const deleteCategory = createAsyncThunk(
  'admin/deleteCategory',
  async (id: number, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      await apiClient.delete(`/admin/categories/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      return id
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to delete Category')
    }
  }
)
export const fetchContacts = createAsyncThunk('admin/fetchContacts', async (token: string) => {
  const res = await apiClient.get(`/admin/contact-messages`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data.data
})
export const markasreviewed = createAsyncThunk(
  'admin/markasreviewed',
  async ({ id, status }: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      await apiClient.post(`/admin/contact/${id}/mark`, { status }, { headers: { Authorization: `Bearer ${token}` } })
      return { id, status }
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to update role')
    }
  }
)

// === MAGAZINES ===
export const fetchCategories = createAsyncThunk('admin/fetchCategories', async (token: string) => {
  const res = await apiClient.get(`/admin/categories`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data.data
})

export const addMagazine = createAsyncThunk(
  'admin/addMagazine',
  async (data: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      const res = await apiClient.post(`/admin/articles`, data, { headers: { Authorization: `Bearer ${token}` } })
      return res.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to add magazine')
    }
  }
)

export const updateMagazine = createAsyncThunk(
  'admin/updateMagazine',
  async ({ id, data }: any, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      const res = await apiClient.put(`/admin/articles/${id}`, data, { headers: { Authorization: `Bearer ${token}` } })
      return res.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to update magazine')
    }
  }
)

export const deleteMagazine = createAsyncThunk(
  'admin/deleteMagazine',
  async (id: number, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      await apiClient.delete(`/admin/articles/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      return id
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to delete magazine')
    }
  }
)

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    users: [] as any[],
    subscriptions: [] as any[],
    comments: [] as any[],
    magazines: [] as any[],
    categories: [] as any[],
    contacts: [] as any[],
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // USERS
      .addCase(fetchUsers.pending, (state) => { state.loading = true })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload })
      .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message || null })
      .addCase(changeUserRole.fulfilled, (state, action) => {
        const u = state.users.find(x => x.id === action.payload.id)
        if (u) u.role = action.payload.role
      })

      // SUBSCRIPTIONS
      .addCase(fetchSubscriptions.fulfilled, (state, action) => { state.subscriptions = action.payload })
      .addCase(addSubscription.fulfilled, (state, action) => { state.subscriptions.unshift(action.payload) })
      .addCase(deleteSubscription.fulfilled, (state, action) => { state.subscriptions = state.subscriptions.filter(s => s.id !== action.payload) })

      // COMMENTS
      .addCase(fetchComments.fulfilled, (state, action) => { state.comments = action.payload })
      .addCase(deleteComment.fulfilled, (state, action) => { state.comments = state.comments.filter(c => c.id !== action.payload) })

      // MAGAZINES
      .addCase(fetchMagazines.fulfilled, (state, action) => { state.magazines = action.payload })
      .addCase(addMagazine.fulfilled, (state, action) => { state.magazines.unshift(action.payload) })
      .addCase(updateMagazine.fulfilled, (state, action) => {
        const m = state.magazines.find(x => x.id === action.payload.id)
        if (m) m.title = action.payload.title
      })
      .addCase(deleteMagazine.fulfilled, (state, action) => { state.magazines = state.magazines.filter(m => m.id !== action.payload) })
      .addCase(fetchContacts.fulfilled, (state, action) => { state.contacts = action.payload })
           // Categoreis
           .addCase(fetchCategories.fulfilled, (state, action) => { state.categories = action.payload })
           .addCase(addCategory.fulfilled, (state, action) => { state.categories.unshift(action.payload) })
           .addCase(updateCategory.fulfilled, (state, action) => {
             const m = state.categories.find(x => x.id === action.payload.id)
             if (m) m.title = action.payload.title
           })
           .addCase(deleteCategory.fulfilled, (state, action) => { state.categories = state.categories.filter(m => m.id !== action.payload) })
      
  
    }
})

export default adminSlice.reducer
