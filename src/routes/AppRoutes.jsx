import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";

import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Clients from "../pages/public/Clients";
import Contact from "../pages/public/Contact";
import DynamicPage from "../pages/public/DynamicPage";

import Login from "../pages/admin/Login";
import Dashboard from '../pages/admin/Dashboard';
import Homepage from "../pages/admin/Homepage";
import Pages from "../pages/admin/Pages";
import AboutManager from "../pages/admin/AboutManager";
import ClientsManager from "../pages/admin/Clients";
import Messages from "../pages/admin/Messages";
import Media from "../pages/admin/Media";
import Settings from "../pages/admin/Settings";
import Users from "../pages/admin/Users";
import NavigationManager from "../pages/admin/NavigationManager";
import ActivityLogs from "../pages/admin/ActivityLogs";
import BackupDatabase from "../pages/admin/BackupDatabase";
import AdminProfile from "../pages/admin/AdminProfile";

import ProtectedRoute from "../components/admin/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/:slug" element={<DynamicPage />} />
      </Route>

      {/* Standalone Clients Portfolio */}
      <Route path="/clients" element={<Clients />} />

      {/* Admin Login */}
      <Route path="/admin/login" element={<Login />} />

      {/* Protected Admin Dashboard */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="homepage" element={<Homepage />} />
          <Route path="pages" element={<Pages />} />
          <Route path="about" element={<AboutManager />} />
          <Route path="clients" element={<ClientsManager />} />
          <Route path="messages" element={<Messages />} />
          <Route path="media" element={<Media />} />
          <Route path="settings" element={<Settings />} />
          <Route path="users" element={<Users />} />
          <Route path="navigation" element={<NavigationManager />} />
          <Route path="logs" element={<ActivityLogs />} />
          <Route path="backup" element={<BackupDatabase />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
