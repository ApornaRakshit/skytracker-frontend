import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';

import skytrackerLogo from '../assets/images/skytracker-logo.png';
import {
  LayoutDashboard,
  Home,
  FileText,
  Users,
  Mail,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Bell,
  ChevronDown,
  Compass,
  Palette,
  Phone,
  Globe,
  Search,
  Shield,
  Activity,
  Database,
  UserCircle,
  Image,
  Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const menuGroups = [
  {
    title: 'OVERVIEW',
    items: [{ name: 'Dashboard', icon: LayoutDashboard, path: '/admin' }]
  },
  {
    title: 'WEBSITE MANAGEMENT',
    items: [
      { name: 'Navigation Management', icon: Compass, path: '/admin/navigation' },
      {
        name: 'Page Management',
        icon: FileText,
        path: '/admin/pages',
        children: [
          { name: 'Home Page', icon: Home, path: '/admin/homepage' },
          { name: 'About Us', icon: FileText, path: '/admin/about' },
          { name: 'Clients', icon: Users, path: '/admin/clients' },
          { name: 'Contact Us', icon: Phone, path: '/admin/settings?tab=contact' },
          { name: 'Create New Page', icon: Plus, path: '/admin/pages?create=1' }
        ]
      }
    ]
  },
  {
    title: 'COMMUNICATION',
    items: [{ name: 'Contact Messages', icon: Mail, path: '/admin/messages' }]
  },
  {
    title: 'WEBSITE SETTINGS',
    items: [
      { name: 'Branding & Appearance', icon: Palette, path: '/admin/settings?tab=branding' },
      { name: 'Media Library', icon: Image, path: '/admin/media' },
      { name: 'Webmail Settings', icon: Globe, path: '/admin/settings?tab=webmail' },
      { name: 'SEO Control Center', icon: Search, path: '/admin/seo' }
    ]
  },
  {
    title: 'SYSTEM MANAGEMENT',
    items: [
      { name: 'Admin Users & Roles', icon: Shield, path: '/admin/users' },
      { name: 'Activity Logs', icon: Activity, path: '/admin/logs' },
      { name: 'Backup & Database', icon: Database, path: '/admin/backup' }
    ]
  },
  {
    title: 'ACCOUNT',
    items: [{ name: 'Admin Profile', icon: UserCircle, path: '/admin/profile' }]
  }
];

const pageTitles = {
  '/admin': 'Dashboard Overview',
  '/admin/homepage': 'Homepage Manager',
  '/admin/about': 'About Us Manager',
  '/admin/pages': 'Pages Manager',
  '/admin/clients': 'Clients Manager',
  '/admin/navigation': 'Navigation Manager',
  '/admin/messages': 'Contact Messages',
  '/admin/settings': 'Website Settings',
  '/admin/users': 'Admin Users & Roles',
  '/admin/logs': 'Activity Logs',
  '/admin/backup': 'Backup & Database',
  '/admin/profile': 'Admin Profile'
};

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const pageTitle = pageTitles[location.pathname] || 'Administration';

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      navigate('/admin/login', { replace: true });
      setLoggingOut(false);
    }
  };

  const initials = (admin?.name || 'A')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#202124] flex font-sans">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#FFFFFF] border-r border-[#E5E7EB] flex flex-col transition-all duration-200 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand */}
        <div className="h-16 px-4 border-b border-[#E5E7EB] flex items-center justify-between shrink-0">
          <Link to="/" title="Go to Home Page" className="flex items-center gap-3 overflow-hidden">
            <img
              src={skytrackerLogo}
              alt="Sky Tracker"
              className="h-11 w-auto max-w-[190px] object-contain"
            />
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-lg text-[#667085] hover:bg-[#F5F6F8] hover:text-[#202124]"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#667085] hover:bg-[#F5F6F8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {menuGroups.map((group) => (
            <div key={group.title}>
              {!collapsed && (
                <div className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-[#667085] uppercase">
                  {group.title}
                </div>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const currentFull = location.pathname + location.search;
                  const isTabActive = item.path.includes('?')
                    ? currentFull === item.path
                    : undefined;
                  return (
                    <div key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/admin'}
                        onClick={() => {
                          setMobileOpen(false);
                          if (item.children) setPagesOpen((prev) => !prev);
                        }}
                        className={({ isActive }) => {
                          const active = isTabActive !== undefined ? isTabActive : isActive;
                          return `flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                            active
                              ? 'bg-[#22C55E]/10 text-[#22C55E] border-l-4 border-[#22C55E]'
                              : 'text-[#202124] hover:bg-[#F5F6F8]'
                          } ${collapsed ? 'justify-center px-2' : ''}`;
                        }}
                        title={collapsed ? item.name : undefined}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon className="w-4 h-4 shrink-0" />
                          {!collapsed && <span className="truncate">{item.name}</span>}
                        </span>
                        {!collapsed && item.children && (
                          <ChevronDown className={`w-4 h-4 shrink-0 opacity-60 transition-transform duration-200 ${pagesOpen ? 'rotate-180' : ''}`} />
                        )}
                      </NavLink>
                      {!collapsed && item.children && pagesOpen && (
                        <div className="mt-1 space-y-1">
                          {item.children.map((sub) => {
                            const SubIcon = sub.icon;
                            const subActive = sub.path.includes('?') ? currentFull === sub.path : location.pathname === sub.path;
                            return (
                              <NavLink
                                key={sub.path}
                                to={sub.path}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                  subActive
                                    ? 'bg-[#22C55E]/10 text-[#22C55E] border-l-4 border-[#22C55E]'
                                    : 'text-[#202124] hover:bg-[#F5F6F8]'
                                }`}
                              >
                                <SubIcon className="w-4 h-4 shrink-0" />
                                <span className="truncate">{sub.name}</span>
                              </NavLink>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Admin Profile & Logout */}
        <div className="p-3 border-t border-[#E5E7EB] space-y-2 shrink-0">
          {!collapsed && (
            <div className="flex items-center gap-3 px-2 py-1.5">
              <div className="w-8 h-8 rounded-full bg-[#22C55E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#202124] truncate">{admin?.name || 'Admin'}</div>
                <div className="text-xs text-[#667085] truncate">{admin?.role || 'super_admin'}</div>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-[#DC2626] hover:bg-red-50 transition-colors ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{loggingOut ? 'Signing out...' : 'Sign Out'}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-[#FFFFFF] border-b border-[#E5E7EB] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#202124] hover:bg-[#F5F6F8]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="text-xs text-[#667085] font-medium">
                Admin <span className="mx-1">/</span> <span className="text-[#22C55E]">{pageTitle}</span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-[#202124] leading-tight">{pageTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F5F6F8] text-xs font-medium text-[#202124] transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#667085]" />
              Visit Website
            </a>

            <button
              onClick={() => navigate('/admin/messages')}
              className="p-2 rounded-lg border border-[#E5E7EB] text-[#667085] hover:text-[#202124] hover:bg-[#F5F6F8] transition"
              title="Messages"
            >
              <Bell className="w-4 h-4" />
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F5F6F8] transition"
              >
                <div className="w-7 h-7 rounded-full bg-[#22C55E] text-white text-xs font-bold flex items-center justify-center">
                  {initials}
                </div>
                <span className="hidden md:block text-sm font-medium text-[#202124]">
                  {admin?.name || 'Admin'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#667085]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-lg py-1.5 z-50">
                  <div className="px-3 py-2 border-b border-[#E5E7EB]">
                    <div className="text-sm font-semibold text-[#202124] truncate">{admin?.name}</div>
                    <div className="text-xs text-[#667085] truncate">{admin?.email}</div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#DC2626] hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
