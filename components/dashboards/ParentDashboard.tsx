import React from 'react';
import { 
  Users, Award, CalendarCheck, FileText, CreditCard, 
  Phone, Mail, CheckCircle2, AlertCircle, ArrowRight, 
  Sparkles, DollarSign, Download, Clock 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const ParentDashboard: React.FC = () => {
  const { 
    t, students, feeRecords, timetableSlots, 
    homeworkList, examResults, setActiveTab, 
    setReportCardStudent, selectedChildId, setSelectedChildId, 
    recordPayment, setSelectedReceipt 
  } = useSchool();

  // Children belonging to parent Hassan Ali
  const myChildren = students.filter(s => s.studentId === 'STU-2026-001' || s.studentId === 'STU-2026-004');
  
  // Selected child
  const activeChild = myChildren.find(c => c.studentId === selectedChildId) || myChildren[0] || students[0];

  // Active child's fees
  const childFees = feeRecords.filter(f => f.studentId === activeChild.studentId);
  const pendingFee = childFees.find(f => f.remainingBalance > 0);

  // Active child's exam result
  const childExamResult = examResults.find(r => r.studentId === activeChild.studentId);

  // Active child's today schedule
  const childSchedule = timetableSlots.filter(t => t.classId === activeChild.classId && t.dayOfWeek === 'Monday');

  const handleInstantPay = () => {
    if (!pendingFee) return;
    const txn = recordPayment({
      feeRecordId: pendingFee.id,
      studentId: activeChild.studentId,
      studentName: activeChild.fullName,
      amount: pendingFee.remainingBalance,
      paymentMethod: 'EVC Plus',
      transactionReference: `EVC-${Math.floor(100000000 + Math.random() * 900000000)}`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      receivedBy: 'Mobile Automated Gateway'
    });
  };

  return (
    <div className="space-y-6">
      {/* Parent Welcome Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-amber-500/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-2 inline-block">
              👨‍👩‍👧 Parent & Guardian Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Welcome, Mr. Hassan Ali
            </h1>
            <p className="text-xs sm:text-sm text-amber-100 mt-1 max-w-xl">
              Monitor your children’s attendance, homework completion, exam performance, and school fee records in real-time.
            </p>
          </div>
          <button
            onClick={() => setReportCardStudent(activeChild)}
            className="bg-white text-amber-800 hover:bg-amber-50 font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-md cursor-pointer transition-all active:scale-95 shrink-0"
          >
            <Download className="w-4 h-4" />
            Official Report Card
          </button>
        </div>

        {/* Child Selector Switcher Tabs */}
        <div className="mt-6 pt-5 border-t border-white/20">
          <p className="text-xs font-semibold text-amber-200 uppercase tracking-wider mb-2.5">
            {t.selectChild}:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {myChildren.map(child => {
              const isSelected = child.studentId === activeChild.studentId;
              return (
                <button
                  key={child.id}
                  onClick={() => setSelectedChildId(child.studentId)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white text-amber-900 shadow-lg scale-102'
                      : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  <img src={child.photoUrl} alt="" className="w-7 h-7 rounded-xl object-cover" />
                  <span>{child.fullName}</span>
                  <span className="text-[10px] opacity-80">({child.className}-{child.section})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Child Health & Performance Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Attendance Percentage */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.attendanceRate}</span>
            <div className="w-7 h-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {activeChild.attendancePercentage}%
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">
            Consistent attendance
          </span>
        </div>

        {/* Academic GPA / Grade */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Current GPA</span>
            <div className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {activeChild.gpa} / 4.0
          </p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">
            Overall Grade: A+
          </span>
        </div>

        {/* Pending Homework */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Active Homework</span>
            <div className="w-7 h-7 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            2 Assigned
          </p>
          <span className="text-[10px] text-purple-600 font-semibold mt-1 block">
            1 submitted, 1 in progress
          </span>
        </div>

        {/* Fee Payment Balance */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tuition Balance</span>
            <div className="w-7 h-7 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className={`text-2xl font-black ${pendingFee ? 'text-amber-600' : 'text-emerald-600'}`}>
            {pendingFee ? `$${pendingFee.remainingBalance}` : '$0 (Paid)'}
          </p>
          <span className="text-[10px] text-slate-400 mt-1 block">
            {pendingFee ? `Due: ${pendingFee.dueDate}` : 'Term 2 Cleared'}
          </span>
        </div>
      </div>

      {/* Fee Instant Payment Banner (If Balance is Pending) */}
      {pendingFee && (
        <div className="p-4 sm:p-5 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-200">
                Tuition Payment Due for {activeChild.fullName}
              </h4>
              <p className="text-xs text-amber-800 dark:text-amber-300/80">
                Remaining Balance: <strong>${pendingFee.remainingBalance}</strong> for {pendingFee.feeType} ({pendingFee.term}).
              </p>
            </div>
          </div>
          <button
            onClick={handleInstantPay}
            className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-white font-bold px-5 py-2.5 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-600/30 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Pay with EVC Plus / Zaad
          </button>
        </div>
      )}

      {/* Grid: Academic Scores Breakdown & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Exam Subject Scores */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Academic Subject Performance</h3>
              <p className="text-xs text-slate-400">Term 1 Official Grade Breakdown</p>
            </div>
            <button
              onClick={() => setReportCardStudent(activeChild)}
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
            >
              Full Report <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {childExamResult?.subjectMarks.slice(0, 5).map(mark => (
              <div key={mark.subjectId} className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">{mark.subjectName}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-mono">{mark.obtainedMarks}/{mark.maxMarks}</span>
                  <span className="w-7 h-7 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center">
                    {mark.grade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teacher Contacts & Support */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            Class Teachers & Advisory
          </h3>
          <p className="text-xs text-slate-400 mb-4">Direct contact with your child's teachers</p>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
                  alt="" 
                  className="w-10 h-10 rounded-2xl object-cover" 
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Mr. Ahmed Jama</h4>
                  <p className="text-[11px] text-slate-500">Class Master & Mathematics Teacher</p>
                </div>
              </div>
              <a
                href="tel:+252615550122"
                className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 hover:bg-emerald-100"
                title="Call Teacher"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80" 
                  alt="" 
                  className="w-10 h-10 rounded-2xl object-cover" 
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Ms. Fatima Aden</h4>
                  <p className="text-[11px] text-slate-500">Somali Literature & Counselor</p>
                </div>
              </div>
              <a
                href="tel:+252615550133"
                className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 hover:bg-emerald-100"
                title="Call Teacher"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
