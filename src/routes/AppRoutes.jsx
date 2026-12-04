import { Routes, Route } from "react-router-dom";
import { useSite } from "../context/SiteContext";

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
import SeoCenter from "../pages/admin/SeoCenter";
import Users from "../pages/admin/Users";
import NavigationManager from "../pages/admin/NavigationManager";
import ActivityLogs from "../pages/admin/ActivityLogs";
import BackupDatabase from "../pages/admin/BackupDatabase";
import AdminProfile from "../pages/admin/AdminProfile";

import ProtectedRoute from "../components/admin/ProtectedRoute";

function AppRoutes() {
  const { navigation, settings } = useSite();
  const pageModes = settings?.page_modes || {};

  const dynamicBuiltInRoutes = (navigation || [])
    .filter((item) => item.url && item.url.startsWith("/") && item.url !== "/")
    .map((item) => {
      const label = (item.label || "").toLowerCase();
      if (label.includes("home")) {
        return <Route key={`nav-home-${item.id}`} path={item.url} element={pageModes.home === "puck" ? <DynamicPage /> : <Home />} />;
      }
      if (label.includes("client") || label.includes("partner")) {
        return <Route key={`nav-client-${item.id}`} path={item.url} element={<Clients />} />;
      }
      if (label.includes("about")) {
        return <Route key={`nav-about-${item.id}`} path={item.url} element={<About />} />;
      }
      if (label.includes("contact")) {
        return <Route key={`nav-contact-${item.id}`} path={item.url} element={<Contact />} />;
      }
      return null;
    })
    .filter(Boolean);

  return (
    <Routes>
      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={pageModes.home === "puck" ? <DynamicPage /> : <Home />} />
        <Route path="/about" element={pageModes.about === "puck" ? <DynamicPage /> : <About />} />
        <Route path="/clients" element={pageModes.clients === "puck" ? <DynamicPage /> : <Clients />} />
        <Route path="/contact" element={pageModes.contact === "puck" ? <DynamicPage /> : <Contact />} />
        {dynamicBuiltInRoutes}
        <Route path="/:slug" element={<DynamicPage />} />
      </Route>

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
          <Route path="seo" element={<SeoCenter />} />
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
