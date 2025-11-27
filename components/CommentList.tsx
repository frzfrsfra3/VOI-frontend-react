import axios from 'axios'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Toaster } from 'react-hot-toast'

export default function CommentList({ issueId }: { issueId: number }) {
  const [comments, setComments] = useState<any[]>([])
  const [text, setText] = useState('')
  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  // Fetch comments
  useEffect(() => {
    axios
      .get(`${apiUrl}/api/comments/${issueId}`)
      .then((r) => setComments(r.data.data))
      .catch(() => {})
  }, [issueId])

  // Post comment
  const post = async () => {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null

    if (!token) {
      toast.error('يجب تسجيل الدخول لنشر تعليق', {
        style: { direction: 'rtl' },
      })
      return
    }

    try {
      await axios.post(
        `${apiUrl}/api/comments/${issueId}`,
        { body: text },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      setText('')

      const res = await axios.get(`${apiUrl}/api/comments/${issueId}`)
      setComments(res.data.data)

      toast.success('تم إضافة التعليق — بانتظار الموافقة', {
        style: { direction: 'rtl' },
      })
    } catch (e: any) {
      const msg =
        e.response?.data?.message ||
        e.response?.data?.error ||
        'حدث خطأ أثناء إرسال التعليق'

      toast.error(msg, {
        style: { direction: 'rtl' },
      })
    }
  }

  return (
    <div className="mt-2">
          <Toaster position="top-right" />
      <div className="space-y-2">
        {comments.map((c) => (
          <div key={c.id} className="text-sm border rounded p-2">
            <div className="font-semibold">
              {c.user?.name || c.user?.email}
            </div>
            <div>{c.body}</div>
          </div>
        ))}
      </div>

      {/* ADD COMMENT SECTION */}
      <div className="mt-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border p-2 rounded"
          placeholder="اكتب تعليقك..."
        />

        <button
          onClick={post}
          className="mt-2 px-4 py-2 rounded bg-blue-600 text-white"
        >
          أضف تعليق
        </button>
      </div>
    </div>
  )
}
