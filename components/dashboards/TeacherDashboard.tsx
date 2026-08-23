import React from 'react';
import { 
  UserCheck, Layers, CalendarCheck, FileText, CheckCircle2, 
  Clock, Plus, ArrowRight, BookOpen, Megaphone 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const TeacherDashboard: React.FC = () => {
  const { 
    t, currentUser, classes, subjects, homeworkList, 
    homeworkSubmissions, timetableSlots, setActiveTab 
  } = useSchool();

  // Assigned classes for Mr. Ahmed Jama (TCH-001)
  const teacherClasses = ['Grade 10-A', 'Grade 11-B', 'Grade 12-A'];
  const teacherSubjects = subjects.filter(s => s.teacherId === 'tch-1');

  // Submissions to grade
  const submissionsPending = homeworkSubmissions.filter(s => s.status === 'submitted');

  // Today's schedule
  const todayClasses = timetableSlots.filter(s => s.teacherId === 'tch-1' && s.dayOfWeek === 'Monday');

  return (
    <div className="space-y-6">
      {/* Teacher Hero Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-emerald-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
            alt=""
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl object-cover ring-4 ring-white/30 shadow-xl"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md">
                👨‍🏫 Faculty Portal
              </span>
              <span className="text-xs text-emerald-200 font-mono">
                TCH-001
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {currentUser?.name || 'Mr. Ahmed Jama'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
              Senior Instructor • Mathematics & Physics Department
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setActiveTab('attendance')}
            className="bg-white text-emerald-800 hover:bg-emerald-50 font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
          >
            <CalendarCheck className="w-4 h-4" />
            {t.markAttendance}
          </button>
          <button
            onClick={() => setActiveTab('homework')}
            className="bg-white/20 hover:bg-white/30 text-white font-semibold px-4 py-2.5 rounded-2xl text-xs backdrop-blur-md flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" />
            New Assignment
          </button>
        </div>
      </div>

      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Classes Assigned */}
        <div 
          onClick={() => setActiveTab('classes')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Assigned Classes</span>
            <div className="w-7 h-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {teacherClasses.length}
          </p>
          <span className="text-[10px] text-slate-400 mt-1 block">
            Grades 10-A, 11-B, 12-A
          </span>
        </div>

        {/* Today's Lectures */}
        <div 
          onClick={() => setActiveTab('timetable')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Today's Lectures</span>
            <div className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {todayClasses.length} Periods
          </p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">
            Next: Lab Hall 3
          </span>
        </div>

        {/* Submissions to Grade */}
        <div 
          onClick={() => setActiveTab('homework')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Pending Review</span>
            <div className="w-7 h-7 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400">
            {submissionsPending.length}
          </p>
          <span className="text-[10px] text-slate-400 mt-1 block">
            Submissions waiting review
          </span>
        </div>

        {/* Average Class Attendance */}
        <div 
          onClick={() => setActiveTab('attendance')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Class Attendance</span>
            <div className="w-7 h-7 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-purple-600 dark:text-purple-400">
            96.8%
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">
            High attendance rate
          </span>
        </div>
      </div>

      {/* Teaching Schedule & Pending Submissions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Today's Teaching Schedule */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                Teaching Schedule for Today
              </h3>
              <p className="text-xs text-slate-400">Monday Timetable & Locations</p>
            </div>
            <button 
              onClick={() => setActiveTab('attendance')}
              className="text-xs text-emerald-600 font-bold hover:underline"
            >
              Take Roll Call
            </button>
          </div>

          <div className="space-y-3">
            {todayClasses.map((c, i) => (
              <div 
                key={c.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold text-xs">
                    P{c.periodNumber}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{c.subjectName}</h4>
                    <p className="text-[11px] text-slate-500">{c.className}-{c.section} • {c.room}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">
                  {c.startTime} - {c.endTime}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Student Submissions to Review */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Student Submissions Awaiting Grading
            </h3>
            <button 
              onClick={() => setActiveTab('homework')}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              {t.viewAll}
            </button>
          </div>

          <div className="space-y-3">
            {homeworkSubmissions.map(sub => (
              <div 
                key={sub.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between"
              >
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{sub.studentName}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{sub.content}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">Submitted: {sub.submittedAt}</span>
                </div>
                <button
                  onClick={() => setActiveTab('homework')}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer shrink-0 transition-colors"
                >
                  Grade
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
