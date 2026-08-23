import React, { useState } from 'react';
import { 
  GraduationCap, Search, Bell, Moon, Sun, Globe, LogOut, 
  Menu, User, Shield, CheckCheck, Sparkles, ChevronDown 
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { Language, Role } from '../types';

interface NavbarProps {
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { 
    t, language, setLanguage, themeMode, setThemeMode, 
    currentUser, logout, switchRole, notifications, 
    markAllNotificationsRead, setIsSearchOpen, setActiveTab, 
    schoolSettings 
  } = useSchool();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const roleLabels: Record<Role, { label: string; badge: string; color: string }> = {
    admin: { label: t.admin, badge: '👑 Admin', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800' },
    teacher: { label: t.teacher, badge: '👨‍🏫 Teacher', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' },
    student: { label: t.student, badge: '🎓 Student', color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800' },
    parent: { label: t.parent, badge: '👨‍👩‍👧 Parent', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800' },
  };

  const currentRoleInfo = currentUser ? roleLabels[currentUser.role] : roleLabels.admin;

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Mobile Menu Toggle & Brand */}
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div 
            onClick={() => setActiveTab('dashboard')} 
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                {schoolSettings.schoolName}
              </span>
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 block -mt-1">
                {schoolSettings.currentTerm} • {schoolSettings.academicYear}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs border border-transparent hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400" />
              <span>{t.search}</span>
            </div>
            <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-[10px] text-slate-400 shadow-xs">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Right Action Icons: Search (mobile), Language, Theme, Notifications, Profile & Role Switcher */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Mobile Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowLangMenu(!showLangMenu); setShowNotifications(false); setShowRoleSwitcher(false); }}
              className="flex items-center gap-1 p-2 sm:px-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
              title={t.language}
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline uppercase">{language}</span>
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-1.5 z-40">
                <button
                  onClick={() => { setLanguage('en'); setShowLangMenu(false); }}
                  className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 ${language === 'en' ? 'font-bold text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  <span>🇬🇧 English</span>
                  {language === 'en' && <span className="text-blue-600 font-bold">•</span>}
                </button>
                <button
                  onClick={() => { setLanguage('so'); setShowLangMenu(false); }}
                  className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 ${language === 'so' ? 'font-bold text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  <span>🇸🇴 Soomaali</span>
                  {language === 'so' && <span className="text-blue-600 font-bold">•</span>}
                </button>
                <button
                  onClick={() => { setLanguage('ar'); setShowLangMenu(false); }}
                  className={`w-full text-right px-3.5 py-2 text-xs flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 font-arabic ${language === 'ar' ? 'font-bold text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  <span>🇸🇦 العربية (RTL)</span>
                  {language === 'ar' && <span className="text-blue-600 font-bold">•</span>}
                </button>
              </div>
            )}
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={themeMode === 'dark' ? t.lightMode : t.darkMode}
          >
            {themeMode === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowLangMenu(false); setShowRoleSwitcher(false); }}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 py-3 px-4 z-40">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{t.notifications}</h4>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto my-1">
                  {notifications.slice(0, 5).map(item => (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (item.linkTab) setActiveTab(item.linkTab);
                        setShowNotifications(false);
                      }}
                      className={`py-2.5 px-1 flex gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl cursor-pointer transition-colors ${!item.read ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''}`}
                    >
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                          {item.message}
                        </p>
                        <span className="text-[10px] text-slate-400 mt-1 block">
                          {item.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => { setActiveTab('notifications'); setShowNotifications(false); }}
                  className="w-full mt-2 py-1.5 text-center text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-xl transition-colors"
                >
                  {t.viewAll} Notifications
                </button>
              </div>
            )}
          </div>

          {/* Role Switcher & User Profile Pill */}
          <div className="relative pl-1">
            <button
              onClick={() => { setShowRoleSwitcher(!showRoleSwitcher); setShowNotifications(false); setShowLangMenu(false); }}
              className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-2xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
            >
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={currentUser?.name || 'User'}
                className="w-7 h-7 rounded-xl object-cover"
              />
              <div className="hidden lg:block text-left">
                <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight truncate max-w-[100px]">
                  {currentUser?.name?.split(' ')[0]}
                </span>
                <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded border ${currentRoleInfo.color}`}>
                  {currentUser?.role.toUpperCase()}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Role Switcher Dropdown */}
            {showRoleSwitcher && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-40">
                <div className="p-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{currentUser?.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{currentUser?.email}</p>
                </div>

                <div className="py-1">
                  <span className="px-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Switch Active Role
                  </span>
                  {(['admin', 'teacher', 'student', 'parent'] as Role[]).map(r => (
                    <button
                      key={r}
                      onClick={() => { switchRole(r); setShowRoleSwitcher(false); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between transition-colors ${
                        currentUser?.role === r 
                          ? 'bg-blue-50 dark:bg-blue-950/60 font-bold text-blue-600 dark:text-blue-400' 
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{roleLabels[r].badge}</span>
                      {currentUser?.role === r && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                    </button>
                  ))}
                </div>

                <div className="pt-1 mt-1 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => { setActiveTab('settings'); setShowRoleSwitcher(false); }}
                    className="w-full text-left px-2.5 py-1.5 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <User className="w-3.5 h-3.5" />
                    {t.settings}
                  </button>
                  <button
                    onClick={() => { logout(); setShowRoleSwitcher(false); }}
                    className="w-full text-left px-2.5 py-1.5 rounded-xl text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    {t.logout}
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
