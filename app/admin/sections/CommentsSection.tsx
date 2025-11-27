import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { RootState } from '@/redux/store'
import {  deleteComment,fetchComments,markcommentasapproved } from '@/redux/Slices/adminSlice'

export default function CommentsSection() {
  const dispatch = useDispatch<any>()
  const { comments = [] } = useSelector((state: RootState) => state.admin)

  const handleRoleChange = async (id: number, approved: number) => {
    try {
      await dispatch(markcommentasapproved({ id, approved })).unwrap()
      toast.success('تم تعليم رؤية الرسالة')
      dispatch(fetchComments(localStorage.getItem('token')))
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ أثناء التحديث')
    }
  }
  const handleRemove = async (id: number) => {
    if (!confirm('هل تريد حذف التعليق؟')) return
    try {
      await dispatch(deleteComment(id)).unwrap()
      toast.success('تم حذف التعليق')
    } catch (e: any) {
      toast.error(e?.message || 'حدث خطأ أثناء الحذف')
    }
  }

  return (
    <div className="space-y-3">
      {comments.length === 0 && (
        <div className="text-gray-400 text-center py-4">لا توجد تعليقات حالياً</div>
      )}
      {comments?.map((c: any) => (
        <div key={c.id} className="p-4 border rounded bg-white shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <div className="font-semibold">{c.user?.name || c.user?.email}</div>
              <div className="text-xs text-gray-400">{new Date(c.created_at).toLocaleString()}</div>
            </div>
            <button
              onClick={() => handleRemove(c.id)}
              className="px-2 py-1 bg-red-50 text-red-600 border rounded"
            >
              حذف
            </button>
            {c.approved==0&&
            <button
              onClick={() => handleRoleChange(c.id,1)}
              className="px-2 py-1 bg-green-50 text-green-600 border rounded"
            >
              approve
            </button>
}
          </div>
          <p className="mt-2">{c.content}</p>
          <div className="text-sm text-gray-500 mt-2">المقال: {c.article?.title}</div>
          <div className="text-sm text-gray-500 mt-2">المحتوى: {c.body}</div>
        </div>
      ))}
    </div>
  )
}
