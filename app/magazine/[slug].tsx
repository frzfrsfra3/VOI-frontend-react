import axios from 'axios'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import CommentList from '../../components/CommentList'

export default function MagazinePage() {
  const router = useRouter()
  const { slug } = router.query
  const [mag, setMag] = useState<any>(null)

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!slug) return
    axios.get(`${apiUrl}/api/magazines/${slug}`).then(r => setMag(r.data))
  }, [slug])

  if (!mag) return <div className="p-4">تحميل...</div>

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">{mag.title}</h1>
      <p className="mb-4">{mag.description}</p>
      <div>
        <h2 className="text-xl">الأعداد</h2>
        {mag.issues.map((issue:any) => (
          <div key={issue.id} className="border p-3 my-2 rounded">
            <h3 className="font-medium">{issue.title}</h3>
            <p className="text-sm">{issue.content.substring(0, 200)}...</p>
            <CommentList issueId={issue.id} />
          </div>
        ))}
      </div>
    </div>
  )
}
