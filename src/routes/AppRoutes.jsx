import { Routes, Route } from 'react-router-dom'

import PublicLayout from '../layouts/PublicLayout'

import Home from '../pages/public/Home'
import About from '../pages/public/About'
import Clients from '../pages/public/Clients'
import Contact from '../pages/public/Contact'

import Login from '../pages/admin/Login'

function AppRoutes() {
  return (
    <Routes>

      {/* Main website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Standalone portfolio page */}
      <Route path="/clients" element={<Clients />} />

      {/* Admin */}
      <Route path="/admin/login" element={<Login />} />

    </Routes>
  )
}

export default AppRoutes