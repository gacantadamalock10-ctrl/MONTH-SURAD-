import React from 'react';
import { 
  LayoutDashboard, Users, UserCheck, BookOpen, Layers, 
  CalendarCheck, Award, Calendar, FileText, Megaphone, 
  Sparkles, CreditCard, Bell, Settings, HeartHandshake, 
  X, ChevronRight, Shield 
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { Role } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { t, activeTab, setActiveTab, currentUser, schoolSettings } = useSchool();
  const currentRole: Role = currentUser?.role || 'admin';

  interface NavItem {
    id: string;
    label: string;
    icon: React.ElementType;
    badge?: string | number;
    roles: Role[];
    category?: string;
  }

  const allNavItems: NavItem[] = [
    // Main Dashboard
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Main' },

    // Academic Management
    { id: 'students', label: t.students, icon: Users, roles: ['admin', 'teacher'], category: 'Academic' },
    { id: 'teachers', label: t.teachers, icon: UserCheck, roles: ['admin'], category: 'Academic' },
    { id: 'classes', label: t.classes, icon: Layers, roles: ['admin', 'teacher'], category: 'Academic' },
    { id: 'subjects', label: t.subjects, icon: BookOpen, roles: ['admin', 'teacher'], category: 'Academic' },
    { id: 'attendance', label: t.attendance, icon: CalendarCheck, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Academic' },
    { id: 'exams', label: t.exams, icon: Award, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Academic' },
    { id: 'timetable', label: t.timetable, icon: Calendar, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Academic' },
    { id: 'homework', label: t.homework, icon: FileText, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Academic' },

    // Communication & Community
    { id: 'announcements', label: t.announcements, icon: Megaphone, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Community' },
    { id: 'events', label: t.events, icon: Sparkles, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Community' },
    
    // Administration & Financials
    { id: 'fees', label: t.fees, icon: CreditCard, roles: ['admin', 'student', 'parent'], category: 'Administrative' },
    { id: 'parents', label: t.parents, icon: HeartHandshake, roles: ['admin'], category: 'Administrative' },
    { id: 'notifications', label: t.notifications, icon: Bell, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Personal' },
    { id: 'settings', label: t.settings, icon: Settings, roles: ['admin', 'teacher', 'student', 'parent'], category: 'Personal' },
  ];

  const allowedNavItems = allNavItems.filter(item => item.roles.includes(currentRole));

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-16 left-0 z-40 h-full lg:h-[calc(100vh-4rem)] w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Mobile Header (Shown on small screens) */}
        <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 lg:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              SS
            </div>
            <span className="font-extrabold text-sm text-slate-900 dark:text-white">
              {schoolSettings.schoolName}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {allowedNavItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer group ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && (
                  <ChevronRight className="w-3.5 h-3.5 text-white/80" />
                )}
              </button>
            );
          })}
        </div>

        {/* Current Active Role Indicator Footer */}
        <div className="p-3 m-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold text-xs">
              <Shield className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                {currentUser?.name}
              </p>
              <p className="text-[10px] text-slate-500 capitalize">
                Role: {currentRole}
              </p>
            </div>
          </div>
        </div>

      </aside>
    </>
  );
};
