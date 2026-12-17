import { lazy, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '../../context/AuthContext'
import ProtectedRoute from '../../components/ProtectedRoute'
import './AdminApp.css'

// Admin area is lazy-loaded as a whole from App.jsx so public visitors never
// download the auth context, axios client or admin pages.
const AdminLogin = lazy(() => import('./AdminLogin'))
const AdminDashboard = lazy(() => import('./AdminDashboard'))
const AdminBlogs = lazy(() => import('./AdminBlogs'))
const CreateBlog = lazy(() => import('./CreateBlog'))
const EditBlog = lazy(() => import('./EditBlog'))
const AdminEvents = lazy(() => import('./AdminEvents'))
const CreateEvent = lazy(() => import('./CreateEvent'))
const EditEvent = lazy(() => import('./EditEvent'))
const ChangePassword = lazy(() => import('./ChangePassword'))
const AdminSecurity = lazy(() => import('./AdminSecurity'))
const AdminNews = lazy(() => import('./AdminNews'))
const CreateNews = lazy(() => import('./CreateNews'))
const EditNews = lazy(() => import('./EditNews'))
const AdminUsers = lazy(() => import('./AdminUsers'))

const protectedRoutes = [
  ['dashboard', AdminDashboard],
  ['blogs', AdminBlogs],
  ['blogs/create', CreateBlog],
  ['blogs/edit/:id', EditBlog],
  ['events', AdminEvents],
  ['events/create', CreateEvent],
  ['events/edit/:id', EditEvent],
  ['change-password', ChangePassword],
  ['security', AdminSecurity],
  ['news', AdminNews],
  ['news/create', CreateNews],
  ['news/edit/:id', EditNews],
  ['users', AdminUsers],
]

// Hide the visitor chat widget (Zoho SalesIQ) while in the admin area
function useHideVisitorChat() {
  useEffect(() => {
    const setChatVisible = (visible) => {
      try {
        window.$zoho?.salesiq?.floatbutton?.visible?.(visible ? 'show' : 'hide')
      } catch { /* widget not loaded */ }
    }
    document.body.classList.add('is-admin')
    setChatVisible(false)
    return () => {
      document.body.classList.remove('is-admin')
      setChatVisible(true)
    }
  }, [])
}

export default function AdminApp() {
  useHideVisitorChat()

  return (
    <AuthProvider>
      <Routes>
        <Route index element={<AdminLogin />} />
        {protectedRoutes.map(([path, Page]) => (
          <Route key={path} path={path} element={
            <ProtectedRoute allowPasswordChange={path === 'change-password'}>
              <Page />
            </ProtectedRoute>
          } />
        ))}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  )
}
