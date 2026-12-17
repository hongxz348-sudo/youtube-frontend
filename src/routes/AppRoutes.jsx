import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import Layout from "@/routes/Layout"
import Home from "@/pages/Home"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import Watch from "@/pages/Watch"
import EditProfile from "@/pages/EditProfile"
import UploadVideo from "@/pages/UploadVideo"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="watch/:id" element={<Watch />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/upload" element={<UploadVideo />} />
        </Route>

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
