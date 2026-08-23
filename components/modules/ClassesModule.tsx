import React, { useState } from 'react';
import { Layers, Plus, Users, Award, BookOpen, X, Edit2, Trash2 } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ClassRoom } from '../../types';

export const ClassesModule: React.FC = () => {
  const { t, classes, addClass, updateClass, deleteClass, teachers, setActiveTab } = useSchool();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<ClassRoom | null>(null);

  const [name, setName] = useState('Grade 10');
  const [section, setSection] = useState('A');
  const [roomNumber, setRoomNumber] = useState('Room 201');
  const [capacity, setCapacity] = useState(35);
  const [teacherName, setTeacherName] = useState('Mr. Ahmed Jama');

  const handleOpenAdd = () => {
    setEditingClass(null);
    setName('Grade 10');
    setSection('A');
    setRoomNumber('Room 204');
    setCapacity(35);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cls: ClassRoom) => {
    setEditingClass(cls);
    setName(cls.name);
    setSection(cls.section);
    setRoomNumber(cls.roomNumber);
    setCapacity(cls.capacity);
    setTeacherName(cls.teacherName);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingClass) {
      updateClass(editingClass.id, {
        name,
        section,
        roomNumber,
        capacity,
        teacherName
      });
    } else {
      addClass({
        name,
        section,
        roomNumber,
        capacity,
        studentCount: 30,
        teacherId: 'tch-1',
        teacherName: teacherName || 'Mr. Ahmed Jama',
        academicYear: '2025/2026'
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-indigo-600" />
            {t.classes} & Grades
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Grade levels, sections, class teacher allocation, and room capacities.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-500/30 transition-all cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          Add New Class
        </button>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {classes.map(cls => (
          <div
            key={cls.id}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center font-black text-sm">
                  {cls.section}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleOpenEdit(cls)}
                    className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteClass(cls.id)}
                    className="p-1.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {cls.name}
              </h3>
              <p className="text-xs text-slate-400 font-medium">{cls.roomNumber}</p>

              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Class Master:</span>
                  <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[120px]">
                    {cls.teacherName}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Enrollment:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {cls.studentCount} / {cls.capacity}
                  </span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full rounded-full" 
                    style={{ width: `${Math.min(100, (cls.studentCount / cls.capacity) * 100)}%` }} 
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('students')}
              className="mt-5 w-full py-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-xs font-semibold text-indigo-600 dark:text-indigo-400 transition-colors"
            >
              View Roster
            </button>
          </div>
        ))}
      </div>

      {/* Add / Edit Class Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editingClass ? 'Edit Class' : 'Create New Class'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Class Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Grade 10"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Section</label>
                  <input
                    type="text"
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Capacity</label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Room Number / Building</label>
                <input
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  placeholder="Room 201 (Science Wing)"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Class Master / Assigned Teacher</label>
                <select
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                >
                  {teachers.map(t => <option key={t.id} value={t.fullName}>{t.fullName} ({t.subject})</option>)}
                </select>
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500"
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
