import React, { useState } from 'react';
import { Calendar, Clock, Plus, Filter, Printer, BookOpen, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { DayOfWeek, TimetableSlot } from '../../types';

export const TimetableModule: React.FC = () => {
  const { t, timetableSlots, addTimetableSlot, classes, subjects, teachers } = useSchool();
  const [selectedClass, setSelectedClass] = useState('cls-1'); // Grade 10-A
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states
  const [formDay, setFormDay] = useState<DayOfWeek>('Monday');
  const [formPeriod, setFormPeriod] = useState(1);
  const [formStartTime, setFormStartTime] = useState('08:00 AM');
  const [formEndTime, setFormEndTime] = useState('08:45 AM');
  const [formSubject, setFormSubject] = useState('Mathematics');
  const [formTeacher, setFormTeacher] = useState('Mr. Ahmed Jama');
  const [formRoom, setFormRoom] = useState('Room 201');

  const days: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const periods = [1, 2, 3, 4, 5, 6];

  const filteredSlots = timetableSlots.filter(s => s.classId === selectedClass);

  const getSlot = (day: DayOfWeek, period: number): TimetableSlot | undefined => {
    return filteredSlots.find(s => s.dayOfWeek === day && s.periodNumber === period);
  };

  const handleCreateSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const currentCls = classes.find(c => c.id === selectedClass);
    addTimetableSlot({
      classId: selectedClass,
      className: currentCls?.name || 'Grade 10',
      section: currentCls?.section || 'A',
      subjectName: formSubject,
      teacherId: 'tch-1',
      teacherName: formTeacher,
      dayOfWeek: formDay,
      periodNumber: formPeriod,
      startTime: formStartTime,
      endTime: formEndTime,
      room: formRoom
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <Calendar className="w-6 h-6 text-blue-600" />
            {t.timetable} & Weekly Class Schedule
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive master schedule for lectures, periods, rooms, and teachers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-200"
          >
            <Printer className="w-4 h-4" />
            Print Schedule
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Schedule Slot
          </button>
        </div>
      </div>

      {/* Class Selector Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
        <label className="text-xs font-semibold text-slate-500">Filter Class:</label>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
        >
          {classes.map(c => (
            <option key={c.id} value={c.id}>{c.name} - Section {c.section} ({c.roomNumber})</option>
          ))}
        </select>
      </div>

      {/* Weekly Schedule Grid (Monday - Saturday) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-4">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[700px]">
            <thead>
              <tr>
                <th className="p-2.5 text-left text-[11px] font-bold uppercase text-slate-400 border-b border-slate-100 dark:border-slate-800 w-24">
                  Day / Period
                </th>
                {periods.map(p => (
                  <th key={p} className="p-2.5 text-center text-[11px] font-bold uppercase text-slate-400 border-b border-slate-100 dark:border-slate-800">
                    Period {p}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {days.map(day => (
                <tr key={day} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-3 font-bold text-xs text-slate-900 dark:text-white">
                    {day}
                  </td>
                  {periods.map(p => {
                    const slot = getSlot(day, p);
                    return (
                      <td key={p} className="p-2">
                        {slot ? (
                          <div className="p-2.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60 shadow-xs">
                            <span className="font-bold text-xs text-blue-700 dark:text-blue-300 block truncate">
                              {slot.subjectName}
                            </span>
                            <span className="text-[10px] text-slate-500 block truncate">
                              {slot.teacherName}
                            </span>
                            <span className="text-[9px] font-mono text-blue-500 font-semibold block mt-1">
                              {slot.startTime} • {slot.room}
                            </span>
                          </div>
                        ) : (
                          <div className="p-2.5 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-[10px] text-slate-300 dark:text-slate-600">
                            Free Period
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Slot Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Add Schedule Period</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSlot} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Day of Week</label>
                  <select
                    value={formDay}
                    onChange={(e) => setFormDay(e.target.value as DayOfWeek)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  >
                    {days.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Period Number</label>
                  <select
                    value={formPeriod}
                    onChange={(e) => setFormPeriod(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  >
                    {periods.map(p => <option key={p} value={p}>Period {p}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Subject</label>
                <input
                  type="text"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Teacher</label>
                <input
                  type="text"
                  value={formTeacher}
                  onChange={(e) => setFormTeacher(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Start Time</label>
                  <input
                    type="text"
                    value={formStartTime}
                    onChange={(e) => setFormStartTime(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Room</label>
                  <input
                    type="text"
                    value={formRoom}
                    onChange={(e) => setFormRoom(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500"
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
