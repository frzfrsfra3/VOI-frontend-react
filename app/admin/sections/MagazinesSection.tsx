import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { RootState } from '@/redux/store'
import { addMagazine, updateMagazine, deleteMagazine,fetchCategories } from '@/redux/Slices/adminSlice'

export default function MagazinesSection() {
  const dispatch = useDispatch<any>()
  const { magazines = [] , categories=[] } = useSelector((state: RootState) => state.admin) // حماية من undefined

  const [title, setTitle] = useState('')
  const [editing, setEditing] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState('')

  const handleAdd = async () => {
    if (!title) return toast.error('أدخل اسم المجلة')
    try {
      await dispatch(addMagazine({ title })).unwrap()
      toast.success('تمت إضافة المجلة')
      setTitle('')
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  const handleCategoryChange = async (magazineId: number, categoryId: string) => {
    try {
      await dispatch(updateMagazine({ 
        id: magazineId, 
        data: { category_id: categoryId ? parseInt(categoryId) : null } 
      })).unwrap()
      toast.success('تم تحديث التصنيف')
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  const handleUpdate = async (id: number) => {
    if (!editTitle) return toast.error('أدخل اسم المجلة')
    try {
      await dispatch(updateMagazine({ id, data: { title: editTitle } })).unwrap()
      toast.success('تم تحديث المجلة')
      setEditing(null)
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('هل تريد حذف المجلة؟')) return
    try {
      await dispatch(deleteMagazine(id)).unwrap()
      toast.success('تم الحذف')
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input
          className="border p-2 rounded flex-1"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="اسم المجلة"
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
              <th className="px-3 py-2">اسم المجلة</th>
              <th className="px-3 py-2">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {magazines.map(m => (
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
                    m.title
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
                          setEditTitle(m.title)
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
                <td className="px-3 py-2">
                <td className="px-3 py-2">
  <select
    value={m.category_id || ''}
    onChange={e => handleCategoryChange(m.id, e.target.value)}
    className="border rounded px-2 py-1"
  >
    <option value="">اختر التصنيف</option>
    {categories.map(c => (
      <option key={c.id} value={c.id}>
        {c.name}
      </option>
    ))}
  </select>
</td>
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
