import React, { useState } from 'react';
import { 
  FileText, Plus, Calendar, Clock, CheckCircle2, 
  Upload, Award, MessageSquare, X, ArrowUpRight 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Homework, HomeworkSubmission } from '../../types';

export const HomeworkModule: React.FC = () => {
  const { 
    t, homeworkList, addHomework, homeworkSubmissions, 
    submitHomework, gradeHomework, currentUser, students 
  } = useSchool();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedHwToSubmit, setSelectedHwToSubmit] = useState<Homework | null>(null);
  const [selectedSubToGrade, setSelectedSubToGrade] = useState<HomeworkSubmission | null>(null);

  // Add Form
  const [title, setTitle] = useState('');
  const [subjectName, setSubjectName] = useState('Mathematics');
  const [className, setClassName] = useState('Grade 10');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('2026-03-20');
  const [maxPoints, setMaxPoints] = useState(100);

  // Student submit form
  const [submissionText, setSubmissionText] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Teacher grade form
  const [gradeScore, setGradeScore] = useState(95);
  const [gradeFeedback, setGradeFeedback] = useState('Excellent problem solving!');

  const handleCreateHw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    addHomework({
      title,
      subjectName,
      classId: 'cls-1',
      className,
      teacherId: 'tch-1',
      teacherName: 'Mr. Ahmed Jama',
      dueDate,
      assignedDate: new Date().toISOString().substring(0, 10),
      description,
      maxPoints
    });
    setIsAddOpen(false);
    setTitle('');
    setDescription('');
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHwToSubmit || !submissionText) return;
    submitHomework({
      homeworkId: selectedHwToSubmit.id,
      studentId: currentUser?.studentId || 'STU-2026-001',
      studentName: currentUser?.name || 'Amina Mohamed',
      content: submissionText,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'submitted'
    });
    setSelectedHwToSubmit(null);
    setSubmissionText('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  const handleTeacherGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubToGrade) return;
    gradeHomework(selectedSubToGrade.id, gradeScore, gradeFeedback);
    setSelectedSubToGrade(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-indigo-600" />
            {t.homework} & Assignments
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Post exercises, receive online student submissions, and provide qualitative feedback.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-500/30 transition-all cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          {t.createHomework}
        </button>
      </div>

      {submitSuccess && (
        <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Assignment submitted successfully to your teacher!
        </div>
      )}

      {/* Homework Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {homeworkList.map(hw => {
          const userSub = homeworkSubmissions.find(s => s.homeworkId === hw.id && (s.studentId === currentUser?.studentId || s.studentId === 'STU-2026-001'));
          return (
            <div
              key={hw.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold">
                    {hw.subjectName}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400">
                    Max: {hw.maxPoints} Pts
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">{hw.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-3 mt-1.5">{hw.description}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs text-slate-500">
                  <div className="flex items-center justify-between">
                    <span>Assigned To:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{hw.className}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Due Date:</span>
                    <span className="font-bold text-rose-600 dark:text-rose-400 font-mono">{hw.dueDate}</span>
                  </div>
                </div>

                {/* If already submitted */}
                {userSub && (
                  <div className="mt-3 p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700 dark:text-emerald-300 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {userSub.status === 'graded' ? 'Graded' : 'Submitted'}
                      </span>
                      {userSub.score !== undefined && (
                        <span className="font-black text-emerald-600 font-mono">{userSub.score} / {hw.maxPoints} pts</span>
                      )}
                    </div>
                    {userSub.feedback && (
                      <p className="text-[10px] text-slate-600 dark:text-slate-300 mt-1 italic">
                        "{userSub.feedback}"
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 flex gap-2">
                {!userSub ? (
                  <button
                    onClick={() => setSelectedHwToSubmit(hw)}
                    className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-500/20 cursor-pointer transition-all"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={() => setSelectedHwToSubmit(hw)}
                    className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Update Submission
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submissions Queue for Grading (Teacher / Admin View) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
          Teacher Grading Desk ({homeworkSubmissions.length} Submissions)
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {homeworkSubmissions.map(sub => (
            <div key={sub.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{sub.studentName}</h4>
                  <span className={`px-2 py-0.2 rounded-full text-[9px] font-bold uppercase ${
                    sub.status === 'graded' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {sub.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-1">
                  Answer: {sub.content}
                </p>
                <span className="text-[10px] text-slate-400 font-mono">Submitted: {sub.submittedAt}</span>
              </div>

              <div className="flex items-center gap-2">
                {sub.score !== undefined && (
                  <span className="text-xs font-bold text-emerald-600 font-mono mr-2">Score: {sub.score}/100</span>
                )}
                <button
                  onClick={() => {
                    setSelectedSubToGrade(sub);
                    setGradeScore(sub.score || 95);
                    setGradeFeedback(sub.feedback || 'Great work!');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
                >
                  Grade / Review
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 1. Modal: Create Homework */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{t.createHomework}</h3>
              <button onClick={() => setIsAddOpen(false)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateHw} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Assignment Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Quadratic Equations Practice"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Subject</label>
                  <input
                    type="text"
                    value={subjectName}
                    onChange={(e) => setSubjectName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Target Class</label>
                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Description & Instructions</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Solve problems 1 through 15 on page 84 of the textbook..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Max Points</label>
                  <input
                    type="number"
                    value={maxPoints}
                    onChange={(e) => setMaxPoints(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500"
                >
                  Publish Homework
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Modal: Student Submit Assignment */}
      {selectedHwToSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Submit Homework</h3>
              <button onClick={() => setSelectedHwToSubmit(null)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">{selectedHwToSubmit.title}</p>
            <p className="text-[11px] text-slate-500 mb-3">{selectedHwToSubmit.description}</p>

            <form onSubmit={handleStudentSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Your Solution / Written Response</label>
                <textarea
                  rows={4}
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  placeholder="Type your answers or solutions here..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <Upload className="w-5 h-5 mx-auto text-slate-400 mb-1" />
                <span className="text-[11px] text-slate-600 dark:text-slate-300 font-semibold block">
                  Attach PDF or Photo of Notebook
                </span>
                <span className="text-[10px] text-slate-400">Click to browse or drag and drop</span>
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedHwToSubmit(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500"
                >
                  Submit for Grading
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Modal: Teacher Grade Submission */}
      {selectedSubToGrade && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Grade Student Submission</h3>
              <button onClick={() => setSelectedSubToGrade(null)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs font-bold text-slate-900 dark:text-white">{selectedSubToGrade.studentName}</p>
            <div className="my-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300">
              {selectedSubToGrade.content}
            </div>

            <form onSubmit={handleTeacherGrade} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Awarded Points (out of 100)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={gradeScore}
                  onChange={(e) => setGradeScore(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Teacher Feedback</label>
                <input
                  type="text"
                  value={gradeFeedback}
                  onChange={(e) => setGradeFeedback(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedSubToGrade(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500"
                >
                  Save Grade & Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
