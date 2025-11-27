import { useState,useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { RootState } from '@/redux/store'
import { addCategory, updateCategory, deleteCategory ,fetchCategories } from '@/redux/Slices/adminSlice'

export default function CategoriesSection() {
  const dispatch = useDispatch<any>()
  const { categories = [] } = useSelector((state: RootState) => state.admin) // حماية من undefined
  const [token, setToken] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [editing, setEditing] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  useEffect(() => {
    if (typeof window !== 'undefined') setToken(localStorage.getItem('token'))
    // if (typeof window !== 'undefined') setUser(JSON.parse(localStorage.getItem('user')))
  }, [])
  const handleAdd = async () => {
    if (!name) return toast.error('أدخل اسم الصنف')
    if (!description) return toast.error('أدخل وصف الصنف')
    try {
      await dispatch(addCategory({ name,description })).unwrap()
      toast.success('تمت إضافة الصنف')
      setName('')
      setDescription('')
      dispatch(fetchCategories(token))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  const handleUpdate = async (id: number) => {
    if (!editTitle) return toast.error('أدخل اسم الصنف')
    if (!editDescription) return toast.error('أدخل وصف الصنف')
    try {
      await dispatch(updateCategory({ id, data: { name: editTitle ,description: editDescription } })).unwrap()
      toast.success('تم تحديث الصنف')
      setEditing(null)
      dispatch(fetchCategories(token))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('هل تريد حذف الصنف؟')) return
    try {
      await dispatch(deleteCategory(id)).unwrap()
      toast.success('تم الحذف')
      dispatch(fetchCategories(token))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input
          className="border p-2 rounded flex-1"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="اسم الصنف"
        />
         <input
          className="border p-2 rounded flex-1"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="وصف الصنف"
        />
        <button
          className="px-3 py-2 bg-green-600 text-white rounded"
          onClick={handleAdd}
        >
          ➕ إضافة
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left">
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">اسم الصنف</th>
              <th className="px-3 py-2">وصف الصنف</th>
              <th className="px-3 py-2">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(m => (
              <tr key={m.id} className="border-t hover:bg-gray-50">
                <td className="px-3 py-2">{m.id}</td>
                <td className="px-3 py-2">
                  {editing === m.id ? (
                    <input
                      className="border p-1 rounded w-full"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                    />
                  ) : (
                    m.name
                  )}
                </td>
                <td className="px-3 py-2">
                  {editing === m.id ? (
                    <input
                      className="border p-1 rounded w-full"
                      value={editDescription}
                      onChange={e => setEditDescription(e.target.value)}
                    />
                  ) : (
                    m.description
                  )}
                </td>
                <td className="px-3 py-2 flex gap-2">
                  {editing === m.id ? (
                    <>
                      <button
                        className="px-2 py-1 bg-blue-50 text-blue-600 rounded"
                        onClick={() => handleUpdate(m.id)}
                      >
                        ✅ حفظ
                      </button>
                      <button
                        className="px-2 py-1 bg-gray-50 text-gray-600 rounded"
                        onClick={() => setEditing(null)}
                      >
                        ❌ إلغاء
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="px-2 py-1 bg-yellow-50 text-yellow-600 rounded"
                        onClick={() => {
                          setEditing(m.id)
                          setEditTitle(m.name)
                          setEditDescription(m.description)
                        }}
                      >
                        ✏️ تعديل
                      </button>
                      <button
                        className="px-2 py-1 bg-red-50 text-red-600 rounded"
                        onClick={() => handleDelete(m.id)}
                      >
                        🗑️ حذف
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
