import React, { useState } from 'react';
import {
  Bell,
  Building2,
  ChevronDown,
  Compass,
  FileBarChart2,
  FlaskConical,
  Gavel,
  GraduationCap,
  HelpCircle,
  Landmark,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  MessageSquare,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  User,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { AppRoute, WorkspaceRole } from '../types';
import { Avatar } from './Avatar';

interface AppShellProps {
  pageTitle: string;
  variant?: 'student' | 'college-admin' | 'platform-admin';
  headerActions?: React.ReactNode;
  hideSearchAndNotifications?: boolean;
  onPlatformSectionClick?: (sectionId: string) => void;
  activePlatformSection?: string;
  children: React.ReactNode;
}

export function AppShell({
  pageTitle,
  variant = 'student',
  headerActions,
  hideSearchAndNotifications = false,
  onPlatformSectionClick,
  activePlatformSection = 'analytics',
  children,
}: AppShellProps) {
  const {
    route,
    user,
    navigate,
    notifications,
    unreadNotificationsCount,
    markAllNotificationsRead,
    markNotificationRead,
    collegeVerifications,
    platformColleges,
    platformMentors,
    moderationReports,
    globalSearchQuery,
    setGlobalSearchQuery,
    resetDemoData,
    showToast,
  } = useApp();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const pendingVerifCount = collegeVerifications.filter((u) => u.status === 'pending').length + 4;
  const pendingCollegeCount = platformColleges.filter((c) => c.status === 'pending').length + 2;
  const pendingMentorCount = platformMentors.filter((m) => m.status === 'pending').length + 7;
  const openReportCount = moderationReports.filter((r) => r.status === 'open').length;

  const studentNavItems: { label: string; route: AppRoute; icon: React.ReactNode; badge?: number }[] = [
    { label: 'Dashboard', route: 'dashboard', icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
    { label: 'Explore', route: 'explore', icon: <Compass className="w-[18px] h-[18px]" /> },
    { label: 'Mentorship', route: 'mentorship', icon: <GraduationCap className="w-[18px] h-[18px]" /> },
    { label: 'Resources', route: 'resources', icon: <FlaskConical className="w-[18px] h-[18px]" /> },
    { label: 'Colleges', route: 'colleges', icon: <Building2 className="w-[18px] h-[18px]" /> },
    { label: 'Clubs & Events', route: 'clubs', icon: <Users className="w-[18px] h-[18px]" /> },
    {
      label: 'Messages',
      route: 'messages',
      icon: <MessageSquare className="w-[18px] h-[18px]" />,
      badge: unreadNotificationsCount,
    },
    { label: 'My Profile', route: 'profile', icon: <User className="w-[18px] h-[18px]" /> },
  ];

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (route !== 'explore') {
      navigate('explore');
    }
  };

  const switchRoleWorkspace = (targetRole: WorkspaceRole) => {
    setUserMenuOpen(false);
    setSidebarOpen(false);
    if (targetRole === 'student') {
      navigate('dashboard');
    } else if (targetRole === 'college-admin') {
      navigate('college-admin');
    } else {
      navigate('platform-admin');
    }
  };

  return (
    <div className="min-h-screen flex bg-surface text-on-surface">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-on-primary/60 z-30 lg:hidden"
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 w-60 h-screen bg-sidebar border-r border-outline-variant flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col overflow-y-auto">
          {/* Brand */}
          <div className="h-16 px-4 border-b border-outline-variant flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                navigate('landing');
              }}
              className="flex items-center gap-2 text-left"
            >
              <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                {variant === 'platform-admin' ? (
                  <ShieldCheck className="w-[18px] h-[18px]" />
                ) : (
                  <Landmark className="w-[18px] h-[18px]" />
                )}
              </div>
              <div>
                <span className="font-headline text-[14px] font-semibold text-on-surface block leading-tight whitespace-nowrap">
                  Cross-Campus
                </span>
                {variant === 'college-admin' && (
                  <span className="text-[11px] font-medium text-secondary block">College Admin</span>
                )}
                {variant === 'platform-admin' && (
                  <span className="text-[11px] font-medium text-secondary block">Platform Ops</span>
                )}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-on-surface-variant hover:text-on-surface"
              aria-label="Close navigation"
            >
              <X className="w-[18px] h-[18px]" />
            </button>
          </div>

          {/* Primary Navigation */}
          {variant === 'student' && (
            <nav aria-label="Main navigation" className="p-2 flex flex-col gap-1">
              {studentNavItems.map((item) => {
                const active = route === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      navigate(item.route);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full flex items-center justify-between px-4 py-2 rounded text-[14px] font-medium transition-colors duration-120 whitespace-nowrap ${
                      active
                        ? 'bg-primary-container text-on-primary-container'
                        : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && item.badge > 0 && (
                      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-on-primary text-[11px] font-medium tabular-nums">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {variant === 'college-admin' && (
            <nav aria-label="College admin navigation" className="p-2 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  navigate('college-admin');
                }}
                aria-current={route === 'college-admin' ? 'page' : undefined}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded text-[14px] font-medium transition-colors whitespace-nowrap ${
                  route === 'college-admin'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <LayoutDashboard className="w-[18px] h-[18px]" />
                <span>Overview</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  navigate('college-admin', { section: 'verifications' });
                }}
                className="w-full flex items-center justify-between px-4 py-2 rounded text-[14px] font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface whitespace-nowrap"
              >
                <span className="flex items-center gap-2">
                  <UserCheck className="w-[18px] h-[18px]" />
                  <span>Verifications</span>
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-warning-container text-on-warning-container text-[11px] font-medium tabular-nums">
                  {pendingVerifCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  navigate('college-admin', { section: 'requests' });
                }}
                className="w-full flex items-center gap-2 px-4 py-2 rounded text-[14px] font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface whitespace-nowrap"
              >
                <FlaskConical className="w-[18px] h-[18px]" />
                <span>Resource Requests</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  navigate('college-admin', { section: 'management' });
                }}
                className="w-full flex items-center gap-2 px-4 py-2 rounded text-[14px] font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface whitespace-nowrap"
              >
                <Users className="w-[18px] h-[18px]" />
                <span>Clubs &amp; Alumni</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  navigate('compliance-reports');
                }}
                aria-current={route === 'compliance-reports' ? 'page' : undefined}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded text-[14px] font-medium transition-colors whitespace-nowrap ${
                  route === 'compliance-reports'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <FileBarChart2 className="w-[18px] h-[18px]" />
                <span>Compliance Reports</span>
              </button>
            </nav>
          )}

          {variant === 'platform-admin' && (
            <nav aria-label="Platform admin navigation" className="p-2 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onPlatformSectionClick?.('analytics');
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded text-[14px] font-medium whitespace-nowrap ${
                  activePlatformSection === 'analytics'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <LineChart className="w-[18px] h-[18px]" />
                <span>Platform Analytics</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onPlatformSectionClick?.('college-queue');
                }}
                className={`w-full flex items-center justify-between px-4 py-2 rounded text-[14px] font-medium whitespace-nowrap ${
                  activePlatformSection === 'college-queue'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Building2 className="w-[18px] h-[18px]" />
                  <span>Colleges</span>
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-warning-container text-on-warning-container text-[11px] font-medium tabular-nums">
                  {pendingCollegeCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onPlatformSectionClick?.('mentor-queue');
                }}
                className={`w-full flex items-center justify-between px-4 py-2 rounded text-[14px] font-medium whitespace-nowrap ${
                  activePlatformSection === 'mentor-queue'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-[18px] h-[18px]" />
                  <span>Mentor Requests</span>
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-medium tabular-nums">
                  {pendingMentorCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onPlatformSectionClick?.('moderation');
                }}
                className={`w-full flex items-center justify-between px-4 py-2 rounded text-[14px] font-medium whitespace-nowrap ${
                  activePlatformSection === 'moderation'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Gavel className="w-[18px] h-[18px]" />
                  <span>Moderation Queue</span>
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-medium tabular-nums">
                  {openReportCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onPlatformSectionClick?.('users');
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded text-[14px] font-medium whitespace-nowrap ${
                  activePlatformSection === 'users'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <Users className="w-[18px] h-[18px]" />
                <span>User Management</span>
              </button>
            </nav>
          )}
        </div>

        {/* Bottom Sidebar */}
        <div className="p-2 border-t border-outline-variant flex flex-col gap-1 shrink-0">
          {/* Role Workspace Switcher */}
          <div className="px-2 py-1.5">
            <p className="text-[11px] font-medium text-on-surface-variant mb-1.5">Switch Console</p>
            <div className="grid grid-cols-3 gap-1 bg-surface-container-lowest p-1 rounded border border-outline-variant">
              <button
                type="button"
                onClick={() => switchRoleWorkspace('student')}
                className={`px-1.5 py-1 rounded-sm text-[11px] font-medium transition-colors ${
                  variant === 'student'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => switchRoleWorkspace('college-admin')}
                className={`px-1.5 py-1 rounded-sm text-[11px] font-medium transition-colors ${
                  variant === 'college-admin'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                College
              </button>
              <button
                type="button"
                onClick={() => switchRoleWorkspace('platform-admin')}
                className={`px-1.5 py-1 rounded-sm text-[11px] font-medium transition-colors ${
                  variant === 'platform-admin'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Platform
              </button>
            </div>
          </div>

          {variant === 'student' && (
            <>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="w-full flex items-center gap-2 px-4 py-2 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface text-[14px] font-medium transition-colors"
              >
                <Settings className="w-[18px] h-[18px]" />
                <span>Settings</span>
              </button>
              <button
                type="button"
                onClick={() => setHelpOpen(true)}
                className="w-full flex items-center gap-2 px-4 py-2 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface text-[14px] font-medium transition-colors"
              >
                <HelpCircle className="w-[18px] h-[18px]" />
                <span>Help</span>
              </button>
            </>
          )}

          <div className="mt-1 p-2 rounded bg-surface-container-low border border-outline-variant flex items-center gap-2">
            {variant === 'student' && (
              <>
                <Avatar src={user.avatarUrl} alt={user.name} className="w-9 h-9 rounded-full object-cover border border-outline-variant" />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-on-surface truncate">{user.name}</p>
                  <p className="text-[12px] text-on-surface-variant truncate">{user.college}</p>
                </div>
              </>
            )}
            {variant === 'college-admin' && (
              <>
                <Avatar
                  src={IMAGES.avatarMentor2}
                  alt="Dr. Sunita Deshpande"
                  className="w-9 h-9 rounded-full object-cover border border-outline-variant"
                />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-on-surface truncate">Dr. Sunita Deshpande</p>
                  <p className="text-[12px] text-on-surface-variant truncate">NIT Kurukshetra Admin</p>
                </div>
              </>
            )}
            {variant === 'platform-admin' && (
              <>
                <Avatar
                  src={IMAGES.avatarMentor4}
                  alt="Arjun Kapoor"
                  className="w-9 h-9 rounded-full object-cover border border-outline-variant"
                />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-on-surface truncate">Arjun Kapoor</p>
                  <p className="text-[12px] text-on-surface-variant truncate">Platform Administrator</p>
                </div>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-16 bg-surface-container-lowest border-b border-outline-variant px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded border border-outline-variant text-on-surface-variant hover:text-on-surface shrink-0"
              aria-label="Open navigation"
            >
              <Menu className="w-[18px] h-[18px]" />
            </button>
            <h1 className="text-[18px] font-semibold tracking-tight text-on-surface truncate">
              {pageTitle}
            </h1>
          </div>

          {headerActions ? (
            <div className="flex items-center gap-2 shrink-0">{headerActions}</div>
          ) : !hideSearchAndNotifications ? (
            <div className="flex items-center gap-4 flex-1 max-w-md justify-end lg:justify-between">
              <form onSubmit={handleGlobalSearchSubmit} className="relative hidden sm:flex items-center w-full max-w-sm">
                <Search className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none" />
                <input
                  type="search"
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder="Search mentors, resources, colleges..."
                  className="w-full rounded border border-outline-variant bg-surface-container-low pl-10 pr-4 py-1.5 text-[14px] text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:border-secondary focus:outline-none"
                />
              </form>

              <div className="flex items-center gap-2 shrink-0 relative">
                {/* Notifications Dropdown Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((prev) => !prev);
                    setUserMenuOpen(false);
                  }}
                  aria-label="Notifications"
                  className="relative inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                >
                  <Bell className="w-[18px] h-[18px]" />
                  {unreadNotificationsCount > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary" />
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 top-11 w-80 bg-surface-container-lowest border border-outline-variant rounded-md shadow-xl p-3 z-50 flex flex-col gap-2">
                    <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                      <span className="text-[13px] font-semibold text-on-surface">Notifications</span>
                      <button
                        type="button"
                        onClick={() => markAllNotificationsRead()}
                        className="text-[12px] font-medium text-secondary hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                      {notifications.slice(0, 4).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            markNotificationRead(n.id);
                            setNotifOpen(false);
                            navigate('messages');
                          }}
                          className={`text-left p-2 rounded border border-outline-variant transition-colors ${
                            n.unread ? 'bg-primary-container/40' : 'bg-surface-container-low'
                          }`}
                        >
                          <p className="text-[13px] font-semibold text-on-surface">{n.title}</p>
                          <p className="text-[12px] text-on-surface-variant mt-0.5">{n.body}</p>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        navigate('messages');
                      }}
                      className="text-center text-[12px] font-medium text-secondary hover:underline pt-1"
                    >
                      Open Messages &amp; Notifications
                    </button>
                  </div>
                )}

                {/* User Menu Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen((prev) => !prev);
                    setNotifOpen(false);
                  }}
                  className="inline-flex items-center gap-2 pl-1 pr-2 py-1 rounded border border-outline-variant bg-surface-container-lowest hover:bg-surface-container"
                >
                  <Avatar src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                  <span className="hidden md:inline text-[12px] font-medium text-on-surface whitespace-nowrap">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-on-surface-variant" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-11 w-56 bg-surface-container-lowest border border-outline-variant rounded-md shadow-xl p-1.5 z-50 flex flex-col gap-1">
                    <div className="px-3 py-2 border-b border-outline-variant">
                      <p className="text-[13px] font-semibold text-on-surface truncate">{user.name}</p>
                      <p className="text-[12px] text-on-surface-variant truncate">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        navigate('profile');
                      }}
                      className="w-full text-left px-3 py-1.5 rounded text-[13px] text-on-surface hover:bg-surface-container flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-on-surface-variant" />
                      <span>My Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => switchRoleWorkspace('college-admin')}
                      className="w-full text-left px-3 py-1.5 rounded text-[13px] text-on-surface hover:bg-surface-container flex items-center gap-2"
                    >
                      <Building2 className="w-4 h-4 text-on-surface-variant" />
                      <span>College Admin Console</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => switchRoleWorkspace('platform-admin')}
                      className="w-full text-left px-3 py-1.5 rounded text-[13px] text-on-surface hover:bg-surface-container flex items-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-on-surface-variant" />
                      <span>Platform Admin Console</span>
                    </button>
                    <div className="border-t border-outline-variant my-1" />
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        navigate('auth', { authMode: 'signin' });
                      }}
                      className="w-full text-left px-3 py-1.5 rounded text-[13px] text-on-surface-variant hover:bg-surface-container hover:text-on-surface flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto flex flex-col gap-6">
          {children}
        </main>
      </div>

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="text-[18px] font-semibold text-on-surface">Workspace Settings</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3 text-[14px]">
              <div className="p-3 rounded border border-outline-variant bg-surface-container-low">
                <p className="font-semibold text-on-surface">Institutional Email Domain</p>
                <p className="text-[13px] text-on-surface-variant mt-0.5">
                  Verified under {user.college} ({user.email})
                </p>
              </div>
              <div className="p-3 rounded border border-outline-variant bg-surface-container-low flex items-center justify-between">
                <div>
                  <p className="font-semibold text-on-surface">Restore Default Seed Data</p>
                  <p className="text-[12px] text-on-surface-variant">
                    Reset requests, chats, and approvals to initial state.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetDemoData();
                    setSettingsOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant hover:bg-surface-container text-[12px] font-medium text-on-surface shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  setSettingsOpen(false);
                  showToast('Workspace preferences saved.');
                }}
                className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[13px] font-medium"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help Modal */}
      {helpOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="text-[18px] font-semibold text-on-surface">Cross-Campus Help &amp; Guidelines</h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3 text-[14px] text-on-surface-variant">
              <p>
                <strong className="text-on-surface">Institutional Verification:</strong> Every account is verified via official <span className="font-mono text-[12px] text-secondary">.ac.in</span> or <span className="font-mono text-[12px] text-secondary">.edu</span> domain checks and approved by your campus administrator.
              </p>
              <p>
                <strong className="text-on-surface">Three Mentorship Tracks:</strong> Choose Reputation Track for faculty &amp; peer advising, Paid Expert Track for alumni 1-on-1 reviews, or Sponsored Track for institutionally funded cohorts.
              </p>
              <p>
                <strong className="text-on-surface">Shared Labs &amp; NAAC/NIRF Credit Tracking:</strong> Approved resource requests and co-hosted events automatically log hours to your institution’s compliance ledger.
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[13px] font-medium"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
