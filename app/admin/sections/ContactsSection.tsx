import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { RootState } from '@/redux/store'
import { markasreviewed,fetchContacts } from '@/redux/Slices/adminSlice'

export default function UsersSection() {
  const dispatch = useDispatch<any>()
  const { contacts = [] } = useSelector((state: RootState) => state.admin)

  const handleRoleChange = async (id: number, status: string) => {
    try {
      await dispatch(markasreviewed({ id, status })).unwrap()
      toast.success('تم تعليم رؤية الرسالة')
      dispatch(fetchContacts(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ أثناء التحديث')
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr className="text-left">
            <th className="px-3 py-2">#</th>
            <th className="px-3 py-2">الاسم</th>
            <th className="px-3 py-2">البريد</th>
            <th className="px-3 py-2">الحالة</th>
            <th className="px-3 py-2">الموضوع</th>
            <th className="px-3 py-2">التفاصيل</th>
            <th className="px-3 py-2">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {contacts.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center text-gray-400 py-4">
                لا يوجد مستخدمين حالياً
              </td>
            </tr>
          )}
          {contacts?.map((u: any) => (
            <tr key={u.id} className="border-t hover:bg-gray-50">
              <td className="px-3 py-2">{u.id}</td>
              <td className="px-3 py-2">{u.name || '-'}</td>
              <td className="px-3 py-2">{u.email}</td>
              <td className="px-3 py-2">{u.status}</td>
              <td className="px-3 py-2">{u.subject}</td>
              <td className="px-3 py-2">{u.message}</td>
              <td className="px-3 py-2">
                {/* <select
                  defaultValue={u.status}
                  onChange={e => handleRoleChange(u.id, e.target.value)}
                  className="border rounded px-2 py-1"
                >
                 
                  <option value="Reviewed">Reviewed</option>
                  <option value="EDITOR">EDITOR</option>
                </select> */}
                <button
                        className="px-2 py-1 bg-red-50 text-green-600 rounded"
                        onClick={e => handleRoleChange(u.id, 'review')}
                      >
                        Review
                      </button>
                    
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
