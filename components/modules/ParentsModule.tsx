import React, { useState } from 'react';
import { HeartHandshake, Search, Phone, Mail, MapPin, Plus, User, Award, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const ParentsModule: React.FC = () => {
  const { t, parents, students, setReportCardStudent } = useSchool();
  const [search, setSearch] = useState('');

  const filtered = parents.filter(p =>
    p.fullName.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <HeartHandshake className="w-6 h-6 text-rose-600" />
            {t.parents} Directory
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Registered parents, guardians, and emergency household contacts.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search parent by name, phone, email..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>
      </div>

      {/* Parents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(p => {
          const children = students.filter(s => p.childrenIds.includes(s.studentId));
          return (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <img
                    src={p.avatar}
                    alt=""
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-rose-500/30 shadow-md"
                  />
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-600 text-[10px] font-bold">
                    {p.occupation}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{p.fullName}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{p.relationship}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-mono">{p.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{p.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{p.address}</span>
                  </div>
                </div>
              </div>

              {/* Children Tag List */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Linked Students ({children.length})
                </span>
                <div className="space-y-1.5">
                  {children.map(child => (
                    <div
                      key={child.id}
                      onClick={() => setReportCardStudent(child)}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <img src={child.photoUrl} alt="" className="w-6 h-6 rounded-lg object-cover" />
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">{child.fullName}</p>
                          <p className="text-[10px] text-slate-400">{child.className}-{child.section}</p>
                        </div>
                      </div>
                      <Award className="w-4 h-4 text-rose-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
