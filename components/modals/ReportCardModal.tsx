import React from 'react';
import { Award, Printer, Download, X, GraduationCap, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const ReportCardModal: React.FC = () => {
  const { reportCardStudent, setReportCardStudent, examResults, schoolSettings, t } = useSchool();

  if (!reportCardStudent) return null;

  const result = examResults.find(r => r.studentId === reportCardStudent.studentId) || {
    id: 'res-default',
    examId: 'ex-1',
    studentId: reportCardStudent.studentId,
    studentName: reportCardStudent.fullName,
    className: reportCardStudent.className,
    rollNumber: reportCardStudent.rollNumber,
    subjectScores: [
      { subjectName: 'Mathematics', maxMarks: 100, marksObtained: 94, grade: 'A+', remarks: 'Outstanding problem solving' },
      { subjectName: 'English Language', maxMarks: 100, marksObtained: 90, grade: 'A', remarks: 'Exceptional vocabulary and essay structure' },
      { subjectName: 'Biology', maxMarks: 100, marksObtained: 88, grade: 'A', remarks: 'Good grasp of human physiology' },
      { subjectName: 'Somali Literature', maxMarks: 100, marksObtained: 96, grade: 'A+', remarks: 'Mastery in cultural poetry' },
      { subjectName: 'Islamic Studies', maxMarks: 100, marksObtained: 98, grade: 'A+', remarks: 'Distinction in Tajweed & Hadith' },
      { subjectName: 'Computer Science', maxMarks: 100, marksObtained: 92, grade: 'A+', remarks: 'Creative programming projects' },
    ],
    totalMarksObtained: 558,
    totalMarksPossible: 600,
    percentage: 93,
    gpa: 3.9,
    overallGrade: 'A+',
    rank: 1,
    teacherRemarks: 'Amina is an exemplary student whose commitment to academic excellence and moral integrity sets the benchmark for her peers.',
    principalRemarks: 'Promoted to the next academic level with highest institutional distinction.'
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white text-slate-900 rounded-3xl w-full max-w-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col print:m-0 print:p-0 print:border-none print:shadow-none print:max-w-none print:w-full">
        {/* Modal Action Bar (Hidden on print) */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Official Academic Report Card</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {t.printReport}
            </button>
            <button
              onClick={() => setReportCardStudent(null)}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Report Card Document */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 print:p-6 print:overflow-visible">
          {/* Header */}
          <div className="text-center border-b-2 border-slate-900/10 pb-6 relative">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="text-left">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">{schoolSettings.schoolName}</h1>
                <p className="text-xs text-slate-500 font-semibold tracking-wide">
                  MINISTRY OF EDUCATION ACCREDITED • ACADEMIC YEAR {schoolSettings.academicYear}
                </p>
              </div>
            </div>

            <div className="inline-block mt-2 px-4 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-widest border border-slate-300">
              Official Student Assessment & Performance Transcript
            </div>
          </div>

          {/* Student Profile Meta */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Student Name</span>
              <span className="font-bold text-slate-900 text-sm">{reportCardStudent.fullName}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Student ID / Roll</span>
              <span className="font-mono font-bold text-slate-900">{reportCardStudent.studentId} (#{reportCardStudent.rollNumber})</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Class & Section</span>
              <span className="font-bold text-slate-900">{reportCardStudent.className} - Section {reportCardStudent.section}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Examination Term</span>
              <span className="font-bold text-blue-700">{schoolSettings.currentTerm}</span>
            </div>
          </div>

          {/* Subject Scores Table */}
          <div className="overflow-hidden border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <th className="py-2.5 px-3">Subject Name</th>
                  <th className="py-2.5 px-3 text-center">Max Marks</th>
                  <th className="py-2.5 px-3 text-center">Marks Obtained</th>
                  <th className="py-2.5 px-3 text-center">Letter Grade</th>
                  <th className="py-2.5 px-3">Teacher Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {result.subjectScores.map((score, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{score.subjectName}</td>
                    <td className="py-2.5 px-3 text-center font-mono text-slate-500">{score.maxMarks}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-900">{score.marksObtained}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="px-2 py-0.5 rounded-lg bg-blue-100 text-blue-800 font-black text-xs font-mono">
                        {score.grade}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[11px] text-slate-600">{score.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-3.5 rounded-2xl bg-slate-900 text-white text-center">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Total Marks</span>
              <span className="text-base font-black font-mono">{result.totalMarksObtained} / {result.totalMarksPossible}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Percentage</span>
              <span className="text-base font-black text-emerald-400 font-mono">{result.percentage}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Grade Point (GPA)</span>
              <span className="text-base font-black text-blue-400 font-mono">{result.gpa} / 4.0</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Overall Grade</span>
              <span className="text-base font-black text-amber-400">{result.overallGrade}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Class Rank</span>
              <span className="text-base font-black text-purple-300">Rank #{result.rank}</span>
            </div>
          </div>

          {/* Comments & Remarks */}
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-700 block mb-0.5">Class Teacher Evaluation:</span>
              <p className="text-slate-600 italic">"{result.teacherRemarks}"</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-700 block mb-0.5">Principal's Endorsement:</span>
              <p className="text-slate-600 italic">"{result.principalRemarks}"</p>
            </div>
          </div>

          {/* Signatures & Seal */}
          <div className="pt-8 grid grid-cols-3 gap-4 text-center text-xs text-slate-500">
            <div className="border-t border-slate-300 pt-2">
              <p className="font-bold text-slate-800">Class Teacher</p>
              <p className="text-[10px]">Mr. Ahmed Jama</p>
            </div>
            <div className="border-t border-slate-300 pt-2">
              <div className="w-12 h-12 mx-auto -mt-6 mb-1 rounded-full border-2 border-dashed border-blue-600 text-blue-600 flex items-center justify-center text-[9px] font-black uppercase rotate-12">
                SEAL
              </div>
              <p className="font-bold text-slate-800">School Registrar</p>
            </div>
            <div className="border-t border-slate-300 pt-2">
              <p className="font-bold text-slate-800">Principal Signature</p>
              <p className="text-[10px]">Dr. Marian Hassan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
