import React from 'react';
import { 
  Users, UserCheck, Layers, CalendarCheck, CreditCard, 
  Award, TrendingUp, ArrowUpRight, Plus, CheckCircle2, 
  Megaphone, Calendar, Clock, DollarSign 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  AreaChart, Area, CartesianGrid 
} from 'recharts';
import { useSchool } from '../../context/SchoolContext';

export const AdminDashboard: React.FC = () => {
  const { 
    t, students, teachers, classes, feeRecords, 
    exams, attendanceRecords, announcements, setActiveTab, 
    setSelectedStudent 
  } = useSchool();

  // Calculate statistics
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalClasses = classes.length;
  
  const totalPendingFees = feeRecords
    .reduce((acc, f) => acc + f.remainingBalance, 0);

  const avgAttendance = 95.8;

  // Chart data: Grade enrollment
  const enrollmentData = classes.slice(0, 8).map(c => ({
    name: c.name,
    students: c.studentCount,
    capacity: c.capacity
  }));

  // Chart data: Weekly attendance trends
  const attendanceTrendData = [
    { day: 'Mon', rate: 96.2 },
    { day: 'Tue', rate: 97.4 },
    { day: 'Wed', rate: 95.1 },
    { day: 'Thu', rate: 98.0 },
    { day: 'Fri', rate: 94.5 },
    { day: 'Sat', rate: 96.8 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-2 inline-block">
            👑 Administrator Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Smart School Command Center
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl">
            Real-time management for enrollment, attendance, financial operations, and academic performance.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setActiveTab('students')}
            className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            {t.addStudent}
          </button>
          <button
            onClick={() => setActiveTab('announcements')}
            className="bg-blue-500/30 hover:bg-blue-500/40 text-white font-semibold px-4 py-2.5 rounded-2xl text-xs border border-white/20 backdrop-blur-md flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <Megaphone className="w-4 h-4" />
            Broadcast Notice
          </button>
        </div>
      </div>

      {/* 6 Key Stat Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Total Students */}
        <div 
          onClick={() => setActiveTab('students')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
        >
          <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center mb-3">
            <Users className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{t.totalStudents}</p>
          <p className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{totalStudents}</p>
          <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
            <TrendingUp className="w-3 h-3" /> +12% this term
          </span>
        </div>

        {/* Total Teachers */}
        <div 
          onClick={() => setActiveTab('teachers')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
        >
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mb-3">
            <UserCheck className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{t.totalTeachers}</p>
          <p className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{totalTeachers}</p>
          <span className="text-[10px] text-slate-400 mt-1 block">Full-time faculty</span>
        </div>

        {/* Total Classes */}
        <div 
          onClick={() => setActiveTab('classes')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
        >
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center mb-3">
            <Layers className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{t.totalClasses}</p>
          <p className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{totalClasses}</p>
          <span className="text-[10px] text-slate-400 mt-1 block">Grades 1 to 12</span>
        </div>

        {/* Avg Attendance */}
        <div 
          onClick={() => setActiveTab('attendance')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
        >
          <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center mb-3">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{t.avgAttendance}</p>
          <p className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{avgAttendance}%</p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">High reliability</span>
        </div>

        {/* Pending Fees */}
        <div 
          onClick={() => setActiveTab('fees')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
        >
          <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center mb-3">
            <DollarSign className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{t.pendingFees}</p>
          <p className="text-xl font-black text-amber-600 dark:text-amber-400 mt-0.5">${totalPendingFees}</p>
          <span className="text-[10px] text-slate-400 mt-1 block">Due this month</span>
        </div>

        {/* Upcoming Exams */}
        <div 
          onClick={() => setActiveTab('exams')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
        >
          <div className="w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center mb-3">
            <Award className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{t.upcomingExams}</p>
          <p className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{exams.filter(e => e.status === 'upcoming').length}</p>
          <span className="text-[10px] text-rose-600 font-semibold mt-1 block">Midterms active</span>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Grade Enrollment */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Enrollment by Grade Level</h3>
              <p className="text-xs text-slate-400">Current active students vs class capacity</p>
            </div>
            <button 
              onClick={() => setActiveTab('classes')}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
            >
              {t.viewAll} <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.15} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '1rem', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="students" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Enrolled" />
                <Bar dataKey="capacity" fill="#94a3b8" opacity={0.3} radius={[6, 6, 0, 0]} name="Capacity" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Weekly Attendance Trend */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Weekly Attendance Percentage</h3>
              <p className="text-xs text-slate-400">Overall school presence rate across all grades</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 text-xs font-bold">
              96.3% Avg
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceTrendData}>
                <defs>
                  <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.15} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[90, 100]} stroke="#94a3b8" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '1rem', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAtt)" name="Attendance %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Section: Recent Registrations & Important Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Students Enrolled */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Student Enrollments</h3>
            <button 
              onClick={() => setActiveTab('students')}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              {t.viewAll}
            </button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {students.slice(0, 4).map(s => (
              <div 
                key={s.id}
                onClick={() => { setSelectedStudent(s); setActiveTab('students'); }}
                className="py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/40 p-2 rounded-2xl cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img src={s.photoUrl} alt="" className="w-10 h-10 rounded-2xl object-cover" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{s.fullName}</p>
                    <p className="text-[11px] text-slate-500">{s.studentId} • {s.className}-{s.section}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 text-[10px] font-bold">
                    GPA {s.gpa}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">{s.attendancePercentage}% Attendance</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Announcements */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Notices</h3>
            <button 
              onClick={() => setActiveTab('announcements')}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              {t.viewAll}
            </button>
          </div>
          <div className="space-y-3">
            {announcements.slice(0, 3).map(a => (
              <div key={a.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-750">
                <div className="flex items-center justify-between mb-1">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 text-[9px] font-bold uppercase">
                    {a.category}
                  </span>
                  <span className="text-[10px] text-slate-400">{a.publishedAt}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{a.title}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">{a.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
