import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { RootState } from '@/redux/store'
import { useRouter } from 'next/navigation';
import { addMagazine, updateMagazine, deleteMagazine,fetchCategories, fetchMagazines } from '@/redux/Slices/adminSlice'
import Link from 'next/link'

export default function MagazinesSection() {
  const dispatch = useDispatch<any>()
  const { magazines = [] , categories=[] } = useSelector((state: RootState) => state.admin) // حماية من undefined

  const [title, setTitle] = useState('')
  const [editing, setEditing] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const router = useRouter();
  const handleAdd = async () => {
    router.push('/add-post')
    if (!title) return toast.error('أدخل اسم المقالة')
    try {
      await dispatch(addMagazine({ title })).unwrap()
      toast.success('تمت إضافة المقالة')
      dispatch(fetchMagazines(localStorage.getItem('token')))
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
      dispatch(fetchMagazines(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  const handlePublishing = async (magazineId: number) => {
    try {
      await dispatch(updateMagazine({ 
        id: magazineId, 
        data: { is_published: 1  } 
      })).unwrap()
      toast.success('تم النشر ')
      dispatch(fetchMagazines(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }
  const handleUnPublishing = async (magazineId: number) => {
    try {
      await dispatch(updateMagazine({ 
        id: magazineId, 
        data: { is_published: 0  } 
      })).unwrap()
      toast.success('تم  حظر النشر ')
      dispatch(fetchMagazines(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }
  const enableComments = async (magazineId: number) => {
    try {
      await dispatch(updateMagazine({ 
        id: magazineId, 
        data: { comments_enabled: 1  } 
      })).unwrap()
      toast.success('تم تفعيل التعليقات ')
      dispatch(fetchMagazines(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }
  const disableComments = async (magazineId: number) => {
    try {
      await dispatch(updateMagazine({ 
        id: magazineId, 
        data: { comments_enabled: 0  } 
      })).unwrap()
      toast.success('تم تعطيل التعليقات ')
      dispatch(fetchMagazines(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }
  const handleUpdate = async (id: number) => {
    if (!editTitle) return toast.error('أدخل اسم المقالة')
    try {
      await dispatch(updateMagazine({ id, data: { title: editTitle } })).unwrap()
      toast.success('تم تحديث المقالة')
      
      setEditing(null)
      dispatch(fetchMagazines(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('هل تريد حذف المقالة؟')) return
    try {
      await dispatch(deleteMagazine(id)).unwrap()
      toast.success('تم الحذف')
      dispatch(fetchMagazines(localStorage.getItem('token')))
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
          placeholder="اسم المقالة"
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
              <th className="px-3 py-2">اسم المقالة</th>
              <th className="px-3 py-2">إجراءات</th>
              <th className="px-3 py-2">category</th>
              <th className="px-3 py-2">is published</th>
              <th className="px-3 py-2">Comments</th>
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
                  <Link  href={`/posts/${m.id}`}>{m.title}</Link>   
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
<td>
{m.is_published==0&&
            <button
                        className="px-2 py-1 bg-red-50 text-green-600 rounded"
                        onClick={e => handlePublishing(m.id)}
                      >
                        Pusblish
                      </button>
}
{m.is_published==1&&
            <button
                        className="px-2 py-1 bg-yellow-50 text-yellow-600 rounded"
                        onClick={e => handleUnPublishing(m.id)}
                      >
                        UnPublish
                      </button>
}
            </td>
            <td>
{m.comments_enabled==1&&
            <button
                        className="px-2 py-1 bg-red-50 text-green-600 rounded"
                        onClick={e => disableComments(m.id)}
                      >
                        Enabled
                      </button>
}
{m.comments_enabled==0&&
            <button
                        className="px-2 py-1 bg-yellow-50 text-yellow-600 rounded"
                        onClick={e => enableComments(m.id)}
                      >
                        Disabled
                      </button>
}
            </td>
              
         
              </tr>
            ))}
         
          </tbody>
        </table>
      </div>
    </div>
  )
}
