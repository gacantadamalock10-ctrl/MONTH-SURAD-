import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, X, User, GraduationCap, BookOpen, Layers, 
  Award, Megaphone, ArrowRight, CornerDownLeft 
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const GlobalSearchModal: React.FC = () => {
  const { 
    isSearchOpen, setIsSearchOpen, students, teachers, 
    classes, subjects, exams, announcements, setActiveTab, 
    setSelectedStudent 
  } = useSchool();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredStudents = q ? students.filter(s => s.fullName.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q) || s.className.toLowerCase().includes(q)).slice(0, 4) : [];
  const filteredTeachers = q ? teachers.filter(t => t.fullName.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q)).slice(0, 3) : [];
  const filteredClasses = q ? classes.filter(c => c.name.toLowerCase().includes(q) || c.roomNumber.toLowerCase().includes(q)).slice(0, 3) : [];
  const filteredSubjects = q ? subjects.filter(sub => sub.name.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q)).slice(0, 3) : [];
  const filteredExams = q ? exams.filter(ex => ex.title.toLowerCase().includes(q) || ex.term.toLowerCase().includes(q)).slice(0, 3) : [];
  const filteredAnnouncements = q ? announcements.filter(a => a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)).slice(0, 3) : [];

  const totalResults = filteredStudents.length + filteredTeachers.length + filteredClasses.length + filteredSubjects.length + filteredExams.length + filteredAnnouncements.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-slate-900 dark:text-white"
      >
        {/* Search Header Input */}
        <div className="p-4 flex items-center gap-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students, teachers, classes, subjects, exams..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none placeholder-slate-400"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 p-1"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          {!q && (
            <div className="text-center py-8 text-slate-400 text-xs">
              Type keywords to search across students, teachers, exams, and classes.
            </div>
          )}

          {q && totalResults === 0 && (
            <div className="text-center py-8 text-slate-400 text-xs">
              No results found for "{query}".
            </div>
          )}

          {/* Students Results */}
          {filteredStudents.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Students
              </span>
              <div className="space-y-1.5">
                {filteredStudents.map(student => (
                  <div
                    key={student.id}
                    onClick={() => {
                      setSelectedStudent(student);
                      setIsSearchOpen(false);
                      setActiveTab('students');
                    }}
                    className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img src={student.photoUrl} alt="" className="w-8 h-8 rounded-xl object-cover" />
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{student.fullName}</p>
                        <p className="text-[10px] text-slate-500">{student.studentId} • {student.className}-{student.section}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Teachers Results */}
          {filteredTeachers.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Teachers
              </span>
              <div className="space-y-1.5">
                {filteredTeachers.map(teacher => (
                  <div
                    key={teacher.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setActiveTab('teachers');
                    }}
                    className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img src={teacher.photoUrl} alt="" className="w-8 h-8 rounded-xl object-cover" />
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{teacher.fullName}</p>
                        <p className="text-[10px] text-slate-500">{teacher.subject} • {teacher.qualification}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Classes & Subjects */}
          {filteredClasses.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Classes
              </span>
              <div className="space-y-1.5">
                {filteredClasses.map(cls => (
                  <div
                    key={cls.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setActiveTab('classes');
                    }}
                    className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 flex items-center justify-center">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{cls.name}</p>
                        <p className="text-[10px] text-slate-500">{cls.studentCount} Students • {cls.roomNumber}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <CornerDownLeft className="w-3.5 h-3.5" />
            <span>Click any item to view</span>
          </div>
          <span>Smart School Fast Search</span>
        </div>
      </motion.div>
    </div>
  );
};
