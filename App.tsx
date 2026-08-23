import React, { useState } from 'react';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineBanner } from './components/OfflineBanner';
import { AuthModal } from './components/AuthModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { AIChat } from './components/AIChat';

// Dashboards
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { TeacherDashboard } from './components/dashboards/TeacherDashboard';
import { ParentDashboard } from './components/dashboards/ParentDashboard';

// Modules
import { StudentsModule } from './components/modules/StudentsModule';
import { TeachersModule } from './components/modules/TeachersModule';
import { ClassesModule } from './components/modules/ClassesModule';
import { SubjectsModule } from './components/modules/SubjectsModule';
import { AttendanceModule } from './components/modules/AttendanceModule';
import { ExamsModule } from './components/modules/ExamsModule';
import { TimetableModule } from './components/modules/TimetableModule';
import { HomeworkModule } from './components/modules/HomeworkModule';
import { AnnouncementsModule } from './components/modules/AnnouncementsModule';
import { EventsModule } from './components/modules/EventsModule';
import { FeesModule } from './components/modules/FeesModule';
import { ParentsModule } from './components/modules/ParentsModule';
import { NotificationsModule } from './components/modules/NotificationsModule';
import { SettingsModule } from './components/modules/SettingsModule';

// Report Card and Receipt Modals
import { ReportCardModal } from './components/modals/ReportCardModal';
import { ReceiptModal } from './components/modals/ReceiptModal';

const MainAppContent: React.FC = () => {
  const { activeTab, currentUser, language, isRTL, themeMode } = useSchool();
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard':
        if (currentUser?.role === 'student') return <StudentDashboard />;
        if (currentUser?.role === 'teacher') return <TeacherDashboard />;
        if (currentUser?.role === 'parent') return <ParentDashboard />;
        return <AdminDashboard />;
      case 'students':
        return <StudentsModule />;
      case 'teachers':
        return <TeachersModule />;
      case 'classes':
        return <ClassesModule />;
      case 'subjects':
        return <SubjectsModule />;
      case 'attendance':
        return <AttendanceModule />;
      case 'exams':
        return <ExamsModule />;
      case 'timetable':
        return <TimetableModule />;
      case 'homework':
        return <HomeworkModule />;
      case 'announcements':
        return <AnnouncementsModule />;
      case 'events':
        return <EventsModule />;
      case 'fees':
        return <FeesModule />;
      case 'parents':
        return <ParentsModule />;
      case 'notifications':
        return <NotificationsModule />;
      case 'settings':
        return <SettingsModule />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Offline Status Alert */}
      <OfflineBanner />

      {/* Main Structural Layout: Sidebar + (Navbar + Content + BottomNav) */}
      <div className="flex-1 flex min-h-screen overflow-hidden">
        {/* Desktop Collapsible / Persistent Sidebar */}
        <Sidebar />

        {/* Right / Main Content Panel */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-24 lg:pb-8">
          {/* Top Sticky Header */}
          <Navbar />

          {/* Dynamic Module Workspace */}
          <main className="flex-1 p-3.5 sm:p-6 md:p-8 max-w-7xl w-full mx-auto animate-in fade-in duration-150">
            {renderActiveModule()}
          </main>
        </div>
      </div>

      {/* Mobile Floating Bottom Bar */}
      <MobileBottomNav />

      {/* AI Assistant Floating Widget */}
      <AIChat />

      {/* Global Modals & Dialogs */}
      <AuthModal />
      <GlobalSearchModal />
      <ReportCardModal />
      <ReceiptModal />
    </div>
  );
};

export default function App() {
  return (
    <SchoolProvider>
      <MainAppContent />
    </SchoolProvider>
  );
}
