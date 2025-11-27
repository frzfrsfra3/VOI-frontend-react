import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
const API = process.env.NEXT_PUBLIC_API_URL || ''

export const fetchSubs = createAsyncThunk('subs/fetch', async () => {
  const token = localStorage.getItem('token')
  const res = await fetch(`${API}/api/admin/subscriptions`, { headers: { Authorization: `Bearer ${token}` } })
  return await res.json()
})

export const deleteSub = createAsyncThunk('subs/delete', async (id: number) => {
  const token = localStorage.getItem('token')
  await fetch(`${API}/api/admin/subscriptions/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
  return id
})

const slice = createSlice({
  name: 'subs',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchSubs.fulfilled, (s, a) => { s.list = a.payload })
    b.addCase(deleteSub.fulfilled, (s, a) => { s.list = s.list.filter((x: any) => x.id !== a.payload) })
  }
})

export default slice.reducer
