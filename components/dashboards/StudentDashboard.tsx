import React from 'react';
import { 
  GraduationCap, Calendar, Clock, BookOpen, CheckCircle2, 
  AlertCircle, Award, FileText, ArrowRight, DollarSign, 
  Sparkles, Download 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const StudentDashboard: React.FC = () => {
  const { 
    t, students, currentUser, timetableSlots, 
    homeworkList, homeworkSubmissions, exams, 
    feeRecords, announcements, setActiveTab, 
    setReportCardStudent 
  } = useSchool();

  // Find active student data (Amina Mohamed STU-2026-001 by default or matched by currentUser)
  const currentStudent = students.find(s => s.studentId === currentUser?.studentId) || students[0];

  // Filter today's timetable (e.g. Monday slots)
  const todaysSchedule = timetableSlots.filter(t => t.classId === currentStudent.classId && t.dayOfWeek === 'Monday');

  // Homework status
  const pendingHomework = homeworkList.filter(h => {
    const sub = homeworkSubmissions.find(s => s.homeworkId === h.id && s.studentId === currentStudent.studentId);
    return !sub || sub.status === 'pending';
  });

  // Student fees
  const studentFee = feeRecords.find(f => f.studentId === currentStudent.studentId);

  // Upcoming exam
  const upcomingExam = exams.find(e => e.status === 'upcoming');

  return (
    <div className="space-y-6">
      {/* Student Profile Card Hero */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentStudent.photoUrl}
            alt={currentStudent.fullName}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl object-cover ring-4 ring-white/30 shadow-xl"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md">
                🎓 {currentStudent.className}-{currentStudent.section}
              </span>
              <span className="text-xs text-blue-200 font-mono">
                {currentStudent.studentId}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {currentStudent.fullName}
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
              Welcome back to your Smart School Academic Portal.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setReportCardStudent(currentStudent)}
            className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
          >
            <Award className="w-4 h-4" />
            {t.exportReport}
          </button>
          <button
            onClick={() => setActiveTab('homework')}
            className="bg-white/20 hover:bg-white/30 text-white font-semibold px-4 py-2.5 rounded-2xl text-xs backdrop-blur-md flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <FileText className="w-4 h-4" />
            Submit Work
          </button>
        </div>
      </div>

      {/* 4 Academic Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Attendance Rate */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.attendanceRate}</span>
            <div className="w-7 h-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {currentStudent.attendancePercentage}%
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">
            Perfect record this month
          </span>
        </div>

        {/* GPA / Average */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.examAverage}</span>
            <div className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {currentStudent.gpa} / 4.0
          </p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">
            Rank: #1 in {currentStudent.className}
          </span>
        </div>

        {/* Pending Homework */}
        <div 
          onClick={() => setActiveTab('homework')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer hover:border-blue-300 dark:hover:border-blue-700 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Assignments Due</span>
            <div className="w-7 h-7 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {pendingHomework.length}
          </p>
          <span className="text-[10px] text-indigo-600 font-semibold mt-1 block">
            Due this week
          </span>
        </div>

        {/* Tuition Fee Status */}
        <div 
          onClick={() => setActiveTab('fees')}
          className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer hover:border-emerald-300 dark:hover:border-emerald-700 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.tuitionStatus}</span>
            <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${
              studentFee?.status === 'paid' 
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600' 
                : 'bg-amber-50 dark:bg-amber-950/60 text-amber-600'
            }`}>
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className={`text-xl font-black ${
            studentFee?.status === 'paid' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'
          }`}>
            {studentFee?.status === 'paid' ? 'Paid In Full' : `$${studentFee?.remainingBalance} Pending`}
          </p>
          <span className="text-[10px] text-slate-400 mt-1 block">
            Term 2 (2026)
          </span>
        </div>
      </div>

      {/* Main Student Section: Today's Schedule & Pending Homework */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Timetable / Classes */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                {t.todaysClasses}
              </h3>
              <p className="text-xs text-slate-400">Monday Schedule for {currentStudent.className}-{currentStudent.section}</p>
            </div>
            <button 
              onClick={() => setActiveTab('timetable')}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              Full Timetable
            </button>
          </div>

          <div className="space-y-3">
            {todaysSchedule.map((slot, index) => (
              <div 
                key={slot.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                  index === 0 
                    ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/80 shadow-xs' 
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200/70 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs ${
                    index === 0 ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}>
                    P{slot.periodNumber}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{slot.subjectName}</h4>
                      {index === 0 && (
                        <span className="px-2 py-0.2 rounded-full bg-blue-600 text-white text-[9px] font-bold animate-pulse">
                          {t.ongoingClass}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">{slot.teacherName} • {slot.room}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {slot.startTime} - {slot.endTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Exams Countdown & Assignments */}
        <div className="space-y-6">
          {/* Upcoming Exam Card */}
          {upcomingExam && (
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-5 rounded-3xl border border-indigo-700/50 shadow-md">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 text-[10px] font-bold uppercase tracking-wider mb-3 inline-block">
                Upcoming Examination
              </span>
              <h4 className="text-base font-extrabold">{upcomingExam.title}</h4>
              <p className="text-xs text-slate-300 mt-1">
                {upcomingExam.term} • {upcomingExam.startDate} to {upcomingExam.endDate}
              </p>
              <div className="mt-4 pt-3 border-t border-indigo-800/80 flex items-center justify-between">
                <span className="text-xs text-indigo-300 font-medium">Clearance Verified</span>
                <button
                  onClick={() => setActiveTab('exams')}
                  className="text-xs text-white font-bold hover:underline flex items-center gap-1"
                >
                  Syllabus <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* Pending Assignments List */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Active Assignments
              </h4>
              <button 
                onClick={() => setActiveTab('homework')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
              >
                {t.viewAll}
              </button>
            </div>
            <div className="space-y-2.5">
              {homeworkList.slice(0, 2).map(hw => (
                <div 
                  key={hw.id}
                  onClick={() => setActiveTab('homework')}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 hover:border-blue-300 cursor-pointer transition-colors"
                >
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 block mb-0.5">
                    {hw.subjectName}
                  </span>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{hw.title}</h5>
                  <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
                    <span>Due: {hw.dueDate}</span>
                    <span>Max {hw.maxPoints} pts</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
