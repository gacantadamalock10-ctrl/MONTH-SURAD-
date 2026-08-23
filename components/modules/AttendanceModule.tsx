import React, { useState } from 'react';
import { 
  CalendarCheck, Calendar, CheckCircle2, XCircle, Clock, 
  AlertCircle, Save, Filter, Users, Sparkles, CheckCheck 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { AttendanceStatus } from '../../types';

export const AttendanceModule: React.FC = () => {
  const { t, students, classes, saveAttendance } = useSchool();

  const [selectedClass, setSelectedClass] = useState('Grade 10');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().substring(0, 10));
  const [attendanceMap, setAttendanceMap] = useState<Record<string, { status: AttendanceStatus; remarks: string }>>({});
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Filter students for the chosen class
  const classStudents = students.filter(s => s.className === selectedClass);

  // Initialize or get status
  const getStudentStatus = (studentId: string): AttendanceStatus => {
    return attendanceMap[studentId]?.status || 'present';
  };

  const getStudentRemarks = (studentId: string): string => {
    return attendanceMap[studentId]?.remarks || '';
  };

  const setStudentStatus = (studentId: string, status: AttendanceStatus) => {
    setAttendanceMap(prev => ({
      ...prev,
      [studentId]: {
        status,
        remarks: prev[studentId]?.remarks || ''
      }
    }));
  };

  const setStudentRemarks = (studentId: string, remarks: string) => {
    setAttendanceMap(prev => ({
      ...prev,
      [studentId]: {
        status: prev[studentId]?.status || 'present',
        remarks
      }
    }));
  };

  // Bulk actions
  const markAll = (status: AttendanceStatus) => {
    const updated: Record<string, { status: AttendanceStatus; remarks: string }> = {};
    classStudents.forEach(s => {
      updated[s.studentId] = {
        status,
        remarks: attendanceMap[s.studentId]?.remarks || ''
      };
    });
    setAttendanceMap(prev => ({ ...prev, ...updated }));
  };

  // Statistics calculation
  const totalInClass = classStudents.length;
  let presentCount = 0;
  let absentCount = 0;
  let lateCount = 0;
  let excusedCount = 0;

  classStudents.forEach(s => {
    const st = getStudentStatus(s.studentId);
    if (st === 'present') presentCount++;
    else if (st === 'absent') absentCount++;
    else if (st === 'late') lateCount++;
    else if (st === 'excused') excusedCount++;
  });

  const presentPercentage = totalInClass > 0 ? Math.round((presentCount / totalInClass) * 100) : 0;

  const handleSave = () => {
    const recordsToSave = classStudents.map(s => ({
      date: selectedDate,
      studentId: s.studentId,
      studentName: s.fullName,
      classId: s.classId,
      className: s.className,
      status: getStudentStatus(s.studentId),
      remarks: getStudentRemarks(s.studentId)
    }));

    saveAttendance(recordsToSave);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <CalendarCheck className="w-6 h-6 text-purple-600" />
            {t.attendance} Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Daily student roll call, attendance registers, and attendance analytics.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-purple-500/30 transition-all cursor-pointer w-fit"
        >
          <Save className="w-4 h-4" />
          {t.saveAttendance}
        </button>
      </div>

      {/* Save Success Alert */}
      {saveSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Attendance for {selectedClass} on {selectedDate} saved successfully!
        </div>
      )}

      {/* Filters & Bulk Actions Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {/* Class Select */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-500">Class:</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white font-semibold"
            >
              {classes.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Date Picker */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-500">Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white font-semibold"
            />
          </div>
        </div>

        {/* Quick Bulk Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => markAll('present')}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 text-xs font-bold hover:bg-emerald-100 transition-colors"
          >
            {t.markAllPresent}
          </button>
          <button
            onClick={() => markAll('absent')}
            className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 text-xs font-bold hover:bg-rose-100 transition-colors"
          >
            Mark All Absent
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-emerald-50 dark:bg-emerald-950/40 p-3.5 rounded-2xl border border-emerald-200 dark:border-emerald-800/60">
          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 block">{t.present}</span>
          <p className="text-xl font-black text-emerald-600 mt-0.5">{presentCount} <span className="text-xs font-normal opacity-80">({presentPercentage}%)</span></p>
        </div>
        <div className="bg-rose-50 dark:bg-rose-950/40 p-3.5 rounded-2xl border border-rose-200 dark:border-rose-800/60">
          <span className="text-[11px] font-semibold text-rose-700 dark:text-rose-300 block">{t.absent}</span>
          <p className="text-xl font-black text-rose-600 mt-0.5">{absentCount}</p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-950/40 p-3.5 rounded-2xl border border-amber-200 dark:border-amber-800/60">
          <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 block">{t.late}</span>
          <p className="text-xl font-black text-amber-600 mt-0.5">{lateCount}</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950/40 p-3.5 rounded-2xl border border-blue-200 dark:border-blue-800/60">
          <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-300 block">{t.excused}</span>
          <p className="text-xl font-black text-blue-600 mt-0.5">{excusedCount}</p>
        </div>
      </div>

      {/* Students Roll Call List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            {selectedClass} Student Roll Call ({classStudents.length} Students)
          </h3>
          <span className="text-xs text-slate-400 font-mono">{selectedDate}</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {classStudents.map(student => {
            const currentStatus = getStudentStatus(student.studentId);
            return (
              <div
                key={student.id}
                className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img src={student.photoUrl} alt="" className="w-10 h-10 rounded-2xl object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{student.fullName}</h4>
                    <p className="text-[10px] text-slate-400 font-mono">Roll: #{student.rollNumber} • {student.studentId}</p>
                  </div>
                </div>

                {/* Status Toggle Buttons */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setStudentStatus(student.studentId, 'present')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      currentStatus === 'present'
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30 scale-102'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {t.present}
                  </button>

                  <button
                    onClick={() => setStudentStatus(student.studentId, 'absent')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      currentStatus === 'absent'
                        ? 'bg-rose-600 text-white shadow-md shadow-rose-500/30 scale-102'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {t.absent}
                  </button>

                  <button
                    onClick={() => setStudentStatus(student.studentId, 'late')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      currentStatus === 'late'
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30 scale-102'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {t.late}
                  </button>

                  <button
                    onClick={() => setStudentStatus(student.studentId, 'excused')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      currentStatus === 'excused'
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 scale-102'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {t.excused}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
