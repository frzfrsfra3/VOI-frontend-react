'use client';
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import { useRouter } from 'next/navigation'
import UsersSection from './sections/UsersSection'
import SubscriptionsSection from './sections/SubscriptionsSection'
import CommentsSection from './sections/CommentsSection'
import MagazinesSection from './sections/MagazinesSection'
import CategoriesSection from './sections/CategoriesSection'
import ContactsSection from './sections/ContactsSection'
import {
  fetchUsers, fetchSubscriptions, fetchComments, fetchMagazines,fetchCategories,fetchContacts,
  changeUserRole, addSubscription, deleteSubscription, deleteComment,
  addMagazine, updateMagazine, deleteMagazine
} from '@/redux/Slices/adminSlice'
import { Toaster } from 'react-hot-toast'
import type { AuthUser } from '@/types/user'
import ProtectedRoute from '@/components/common/ProtectedRoute'
import { Menu } from 'lucide-react'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function AdminPage() {
  const router = useRouter()
  const dispatch = useDispatch<any>()
  const { users, subscriptions, comments, magazines, loading } = useSelector((state: RootState) => state.admin)
  const [section, setSection] = useState<'users' | 'categories' | 'contacts' | 'subscriptions' | 'comments' | 'magazines'>('users')
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<AuthUser | any | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') setToken(localStorage.getItem('token'))
    if (typeof window !== 'undefined') setUser(JSON.parse(localStorage.getItem('user')))
  }, [])

  useEffect(() => {
    if (!token) return
    dispatch(fetchUsers(token))
    dispatch(fetchSubscriptions(token))
    dispatch(fetchComments(token))
    dispatch(fetchMagazines(token))
    dispatch(fetchCategories(token))
    dispatch(fetchContacts(token))
    // if (user && user.role.toUpperCase() !== 'ADMIN') router.push('/')

    const streamUrl = `${API}/api/admin/stream?token=${token}`
    const es = new EventSource(streamUrl)
    es.onmessage = (ev) => {
      try {
        const payload = JSON.parse(ev.data)
        if (payload.action === 'users_updated') dispatch(fetchUsers(token))
        if (payload.action === 'subscriptions_updated') dispatch(fetchSubscriptions(token))
        if (payload.action === 'comments_updated') dispatch(fetchComments(token))
        if (payload.action === 'magazines_updated') dispatch(fetchMagazines(token))
        if (payload.action === 'categories_updated') dispatch(fetchCategories(token))
        if (payload.action === 'contacts_updated') dispatch(fetchContacts(token))
      } catch (e) { console.error(e) }
    }
    return () => es.close()
  }, [dispatch, token])

  if (!token) return <div className="p-6 text-center">🚫 لا تملك صلاحية الوصول</div>
  if (loading) return <div className="p-6 text-center">جارٍ التحميل...</div>

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row text-gray-800">
        <Toaster position="top-right" />

        {/* الشريط الجانبي (يتحول إلى منبثق في الشاشات الصغيرة) */}
        <aside className={`fixed md:static top-0 right-0 z-40 bg-white w-64 h-full shadow-sm transform transition-transform duration-300
            ${sidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
          <div className="p-4 bg-blue-600 text-white border-b flex justify-between items-center md:block">
            <div>
              <h2 className="font-bold">لوحة الإدارة</h2>
              <div className="text-xs text-blue-100">إدارة النظام</div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-white text-2xl"
            >✕</button>
          </div>
          <nav className="p-4 space-y-2">
            <button onClick={() => { setSection('users'); setSidebarOpen(false) }}
              className={`w-full text-right px-3 py-2 rounded ${section === 'users'
                ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600'
                : 'hover:bg-gray-50'}`}>
              👥 المستخدمون
            </button>
            <button onClick={() => { setSection('contacts'); setSidebarOpen(false) }}
              className={`w-full text-right px-3 py-2 rounded ${section === 'contacts'
                ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600'
                : 'hover:bg-gray-50'}`}>
              📚 Contacts
            </button>
            {/* <button onClick={() => { setSection('subscriptions'); setSidebarOpen(false) }}
              className={`w-full text-right px-3 py-2 rounded ${section === 'subscriptions'
                ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600'
                : 'hover:bg-gray-50'}`}>
              📰 الاشتراكات
            </button> */}
            <button onClick={() => { setSection('comments'); setSidebarOpen(false) }}
              className={`w-full text-right px-3 py-2 rounded ${section === 'comments'
                ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600'
                : 'hover:bg-gray-50'}`}>
              💬 التعليقات
            </button>
            <button onClick={() => { setSection('magazines'); setSidebarOpen(false) }}
              className={`w-full text-right px-3 py-2 rounded ${section === 'magazines'
                ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600'
                : 'hover:bg-gray-50'}`}>
              📚 المقالات
            </button>
            <button onClick={() => { setSection('categories'); setSidebarOpen(false) }}
              className={`w-full text-right px-3 py-2 rounded ${section === 'categories'
                ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600'
                : 'hover:bg-gray-50'}`}>
              📚 Categories
            </button>
          </nav>
        </aside>

        {/* المحتوى الرئيسي */}
        <main className="flex-1 p-4 md:p-6 mt-14 md:mt-0">
          <header className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-xl md:text-2xl font-bold">
                {section === 'users' ? 'المستخدمون'
                  : section === 'subscriptions' ? 'الاشتراكات'
                  : section === 'contacts' ? 'رسائل التواصل'
                  
                  : section === 'categories' ? 'الأصناف'
                    : section === 'comments' ? 'التعليقات'
                      : 'المقالات'}
              </h1>
              <p className="text-sm text-gray-500">مرحبًا في لوحة الإدارة</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (token) {
                    dispatch(fetchUsers(token))
                    dispatch(fetchSubscriptions(token))
                    dispatch(fetchComments(token))
                    dispatch(fetchMagazines(token))
                    dispatch(fetchCategories(token))
                    dispatch(fetchContacts(token))
                  }
                }}
                className="px-3 md:px-4 py-2 bg-blue-600 text-white rounded text-sm md:text-base"
              >
                🔄 تحديث
              </button>
              {/* زر القائمة للجوال */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 bg-white rounded shadow text-blue-600"
              >
                <Menu size={22} />
              </button>
            </div>
          </header>

          <div className="bg-white p-3 md:p-4 rounded shadow">
            {section === 'users' && <UsersSection />}
            {section === 'subscriptions' && <SubscriptionsSection />}
            {section === 'comments' && <CommentsSection />}
            {section === 'magazines' && <MagazinesSection />}
            {section === 'categories' && <CategoriesSection />}
            {section === 'contacts' && <ContactsSection />}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
