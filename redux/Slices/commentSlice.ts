import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
const API = process.env.NEXT_PUBLIC_API_URL || ''

export const fetchComments = createAsyncThunk('comments/fetch', async () => {
  const token = localStorage.getItem('token')
  const res = await fetch(`${API}/api/admin/comments`, { headers: { Authorization: `Bearer ${token}` } })
  return await res.json()
})

export const deleteComment = createAsyncThunk('comments/delete', async (id: number) => {
  const token = localStorage.getItem('token')
  await fetch(`${API}/api/admin/comments/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
  return id
})

const slice = createSlice({
  name: 'comments',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchComments.fulfilled, (s, a) => { s.list = a.payload })
    b.addCase(deleteComment.fulfilled, (s, a) => { s.list = s.list.filter((x: any) => x.id !== a.payload) })
  }
})

export default slice.reducer
