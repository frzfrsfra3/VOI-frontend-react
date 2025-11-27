import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { RootState } from '@/redux/store'
import { addSubscription, deleteSubscription } from '@/redux/Slices/adminSlice'

export default function SubscriptionsSection() {
  const dispatch = useDispatch<any>()
  const { subscriptions, users, magazines } = useSelector((state: RootState) => state.admin)

  const [userId, setUserId] = useState<number | null>(null)
  const [magId, setMagId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  const handleAdd = async () => {
    if (!userId || !magId) return toast.error('اختر مستخدم والمجلة')
    setLoading(true)
    try {
      await dispatch(addSubscription({ userId, magazineId: magId })).unwrap()
      toast.success('تمت إضافة الاشتراك')
      setUserId(null)
      setMagId(null)
    } catch (e: any) {
      
      toast.error(e?.error )
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async (id: number) => {
    if (!confirm('حذف الاشتراك؟')) return
    try {
      await dispatch(deleteSubscription(id)).unwrap()
      toast.success('تم حذف الاشتراك')
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ')
    }
  }

  return (
    <div>
      <div className="mb-4 flex gap-2 items-center">
        <select className="border p-2 rounded flex-1" value={userId || ''} onChange={e => setUserId(Number(e.target.value))}>
          <option value="">اختر مستخدم</option>
          {users.map((u: any) => <option key={u.id} value={u.id}>{u.name || u.email}</option>)}
        </select>

        <select className="border p-2 rounded flex-1" value={magId || ''} onChange={e => setMagId(Number(e.target.value))}>
          <option value="">اختر مجلة</option>
          {magazines.map((m: any) => <option key={m.id} value={m.id}>{m.title}</option>)}
        </select>

        <button
          className={`px-3 py-2 bg-green-600 text-white rounded ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={handleAdd}
          disabled={loading}
        >
          ➕ إضافة
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left">
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">المستخدم</th>
              <th className="px-3 py-2">المجلة</th>
              <th className="px-3 py-2">التاريخ</th>
              <th className="px-3 py-2">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((s: any) => (
              <tr key={s.id} className="border-t hover:bg-gray-50">
                <td className="px-3 py-2">{s.id}</td>
                <td className="px-3 py-2">{s.user?.name || s.user?.email}</td>
                <td className="px-3 py-2">{s.magazine?.title}</td>
                <td className="px-3 py-2">{new Date(s.createdAt).toLocaleString()}</td>
                <td className="px-3 py-2">
                  <button
                    onClick={() => handleRemove(s.id)}
                    className="px-3 py-1 bg-red-50 text-red-600 border rounded"
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
