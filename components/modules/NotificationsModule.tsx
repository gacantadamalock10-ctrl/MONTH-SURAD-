import React from 'react';
import { Bell, CheckCheck, Trash2, CheckCircle2, AlertCircle, Info, Award } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const NotificationsModule: React.FC = () => {
  const { t, notifications, markNotificationRead, markAllNotificationsRead, setActiveTab } = useSchool();

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertCircle className="w-5 h-5 text-amber-500" />;
      case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'announcement': return <Award className="w-5 h-5 text-blue-500" />;
      default: return <Info className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <Bell className="w-6 h-6 text-blue-600" />
            {t.notifications} Center
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time push alerts, academic updates, and urgent school notices.
          </p>
        </div>

        <button
          onClick={markAllNotificationsRead}
          className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer w-fit"
        >
          <CheckCheck className="w-4 h-4" />
          Mark All Read
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        {notifications.map(item => (
          <div
            key={item.id}
            onClick={() => {
              markNotificationRead(item.id);
              if (item.linkTab) setActiveTab(item.linkTab);
            }}
            className={`p-4 sm:p-5 flex items-start gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 cursor-pointer transition-colors ${
              !item.read ? 'bg-blue-50/30 dark:bg-blue-950/20' : ''
            }`}
          >
            <div className="p-2 rounded-2xl bg-slate-100 dark:bg-slate-800 shrink-0">
              {getIcon(item.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                  {item.title}
                </h4>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">
                  {item.timestamp}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {item.message}
              </p>
            </div>

            {!item.read && (
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0 mt-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
