import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { RootState } from '@/redux/store'
import { changeUserRole, fetchUsers } from '@/redux/Slices/adminSlice'

export default function UsersSection() {
  const dispatch = useDispatch<any>()
  const { users = [] } = useSelector((state: RootState) => state.admin)

  const handleRoleChange = async (id: number, role: string) => {
    try {
      await dispatch(changeUserRole({ id, role })).unwrap()
      toast.success('تم تغيير صلاحية المستخدم')
    
      dispatch(fetchUsers(localStorage.getItem('token')))
      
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
            <th className="px-3 py-2">الصلاحية</th>
            <th className="px-3 py-2">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center text-gray-400 py-4">
                لا يوجد مستخدمين حالياً
              </td>
            </tr>
          )}
          {users?.map((u: any) => (
            <tr key={u.id} className="border-t hover:bg-gray-50">
              <td className="px-3 py-2">{u.id}</td>
              <td className="px-3 py-2">{u.name || '-'}</td>
              <td className="px-3 py-2">{u.email}</td>
              <td className="px-3 py-2">{u.role_name}</td>
              <td className="px-3 py-2">
                <select
                  defaultValue={u.role}
                  onChange={e => handleRoleChange(u.id, e.target.value)}
                  className="border rounded px-2 py-1"
                >
                 <option value="">Select Role</option>
                  <option value="ADMIN">ADMIN</option>
                  <option value="EDITOR">EDITOR</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
