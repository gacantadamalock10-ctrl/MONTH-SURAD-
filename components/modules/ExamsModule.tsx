import React, { useState } from 'react';
import { 
  Award, Plus, Calendar, CheckCircle2, Clock, 
  FileText, Download, Printer, Sparkles, X, ChevronRight 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Exam, ExamResult } from '../../types';

export const ExamsModule: React.FC = () => {
  const { 
    t, exams, addExam, examResults, students, 
    setReportCardStudent, subjects 
  } = useSchool();

  const [activeTab, setActiveTab] = useState<'schedules' | 'results'>('schedules');
  const [isAddExamOpen, setIsAddExamOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('Final Semester Exams (Term 2)');
  const [term, setTerm] = useState('Term 2');
  const [academicYear, setAcademicYear] = useState('2025/2026');
  const [startDate, setStartDate] = useState('2026-04-10');
  const [endDate, setEndDate] = useState('2026-04-22');

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    addExam({
      title,
      term,
      academicYear,
      startDate,
      endDate,
      status: 'upcoming',
      description: 'Comprehensive examinations covering all core curriculum subjects.'
    });
    setIsAddExamOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <Award className="w-6 h-6 text-rose-600" />
            {t.exams} & Academic Grading
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Assessment schedules, grading sheets, and official student report cards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddExamOpen(true)}
            className="px-4 py-2 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-rose-500/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {t.createExam}
          </button>
        </div>
      </div>

      {/* Tabs: Schedules vs Results */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('schedules')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'schedules'
              ? 'border-rose-600 text-rose-600 dark:text-rose-400'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Exam Timetables & Schedules ({exams.length})
        </button>
        <button
          onClick={() => setActiveTab('results')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'results'
              ? 'border-rose-600 text-rose-600 dark:text-rose-400'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Official Grade Sheets & Report Cards
        </button>
      </div>

      {/* 1. Exam Schedules */}
      {activeTab === 'schedules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {exams.map(exam => (
            <div
              key={exam.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    exam.status === 'upcoming' 
                      ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600' 
                      : exam.status === 'ongoing' 
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600' 
                      : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600'
                  }`}>
                    {exam.status}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{exam.academicYear}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">{exam.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{exam.description}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Duration: {exam.startDate} to {exam.endDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-slate-400" />
                    <span>Term: {exam.term}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('results')}
                className="mt-5 w-full py-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-xs font-semibold text-rose-600 dark:text-rose-400 transition-colors"
              >
                View Marks & Results
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 2. Exam Results & Report Cards */}
      {activeTab === 'results' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Published Exam Results Sheet (Mid-Term Assessment 2026)
              </h3>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {examResults.map(res => {
                const student = students.find(s => s.studentId === res.studentId);
                return (
                  <div
                    key={res.id}
                    className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img src={student?.photoUrl} alt="" className="w-11 h-11 rounded-2xl object-cover" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">{res.studentName}</h4>
                          <span className="px-2 py-0.2 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 text-[10px] font-bold">
                            Rank #{res.rank}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">{res.className} • Roll: #{res.rollNumber}</p>
                      </div>
                    </div>

                    {/* Scores summary */}
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <div className="text-center sm:text-left">
                        <span className="text-[10px] text-slate-400 block">Total Marks</span>
                        <span className="font-mono font-bold text-slate-900 dark:text-white">{res.totalMarksObtained} / {res.totalMarksPossible}</span>
                      </div>
                      <div className="text-center sm:text-left">
                        <span className="text-[10px] text-slate-400 block">Percentage</span>
                        <span className="font-bold text-emerald-600">{res.percentage}%</span>
                      </div>
                      <div className="text-center sm:text-left">
                        <span className="text-[10px] text-slate-400 block">GPA</span>
                        <span className="font-bold text-blue-600">{res.gpa}</span>
                      </div>
                      <div className="text-center sm:text-left">
                        <span className="text-[10px] text-slate-400 block">Grade</span>
                        <span className="px-2.5 py-0.5 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 font-black">
                          {res.overallGrade}
                        </span>
                      </div>

                      <button
                        onClick={() => student && setReportCardStudent(student)}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer ml-auto"
                      >
                        <Award className="w-4 h-4" />
                        {t.exportReport}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Add Exam Modal */}
      {isAddExamOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{t.createExam}</h3>
              <button onClick={() => setIsAddExamOpen(false)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateExam} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Exam Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Term</label>
                  <select
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  >
                    <option value="Term 1">Term 1</option>
                    <option value="Term 2">Term 2</option>
                    <option value="Term 3">Term 3</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Academic Year</label>
                  <input
                    type="text"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddExamOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-500"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
