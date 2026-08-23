import React from 'react';
import { 
  LayoutDashboard, BookOpen, FileText, Bell, Settings 
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const MobileBottomNav: React.FC = () => {
  const { activeTab, setActiveTab, t, notifications } = useSchool();
  const unreadCount = notifications.filter(n => !n.read).length;

  const items = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'timetable', label: t.timetable, icon: BookOpen },
    { id: 'homework', label: t.homework, icon: FileText },
    { id: 'notifications', label: t.notifications, icon: Bell, badge: unreadCount },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 safe-area-pb">
      <div className="flex items-center justify-around">
        {items.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer relative ${
                isActive 
                  ? 'text-blue-600 dark:text-blue-400 font-bold scale-105' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight mt-0.5 whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
