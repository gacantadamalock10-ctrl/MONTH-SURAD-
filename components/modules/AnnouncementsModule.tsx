import React, { useState } from 'react';
import { Megaphone, Plus, Pin, Calendar, Users, X, Trash2 } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Announcement } from '../../types';

export const AnnouncementsModule: React.FC = () => {
  const { t, announcements, addAnnouncement, deleteAnnouncement } = useSchool();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Academic' | 'General' | 'Emergency' | 'Sports' | 'Fees'>('Academic');
  const [targetAudience, setTargetAudience] = useState<'all' | 'students' | 'teachers' | 'parents'>('all');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [isPinned, setIsPinned] = useState(false);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    addAnnouncement({
      title,
      category,
      targetAudience,
      content,
      publishedAt: new Date().toISOString().substring(0, 10),
      authorName: 'School Principal',
      priority,
      pinned: isPinned
    });
    setIsAddOpen(false);
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <Megaphone className="w-6 h-6 text-amber-600" />
            {t.announcements} & Bulletins
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Broadcast official communications to students, parents, and teachers.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/30 transition-all cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          {t.createAnnouncement}
        </button>
      </div>

      {/* Announcements List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {announcements.map(item => (
          <div
            key={item.id}
            className={`bg-white dark:bg-slate-900 rounded-3xl border p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${
              item.pinned 
                ? 'border-amber-400/80 dark:border-amber-600/60 ring-2 ring-amber-400/20' 
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    item.category === 'Emergency' ? 'bg-red-100 text-red-700' : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                  }`}>
                    {item.category}
                  </span>
                  {item.pinned && (
                    <span className="flex items-center gap-1 text-[10px] text-amber-600 font-bold">
                      <Pin className="w-3 h-3 fill-amber-600" /> Pinned
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400">{item.publishedAt}</span>
                  <button
                    onClick={() => deleteAnnouncement(item.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 whitespace-pre-line leading-relaxed">
                {item.content}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>Audience: <strong className="uppercase">{item.targetAudience}</strong></span>
              <span>By: <strong>{item.authorName}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Announcement Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{t.createAnnouncement}</h3>
              <button onClick={() => setIsAddOpen(false)} className="p-1 rounded-xl text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Headline / Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. End of Term Parent-Teacher Conference"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  >
                    <option value="Academic">Academic</option>
                    <option value="General">General</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Sports">Sports</option>
                    <option value="Fees">Fees & Finance</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Target Audience</label>
                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  >
                    <option value="all">Everyone</option>
                    <option value="students">Students Only</option>
                    <option value="parents">Parents Only</option>
                    <option value="teachers">Teachers Only</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Announcement Body</label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type the full message details here..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pinNotice"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-600"
                />
                <label htmlFor="pinNotice" className="font-semibold text-slate-700 dark:text-slate-300">
                  Pin to Top of Feed
                </label>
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
                  className="px-5 py-2 rounded-xl bg-amber-600 text-white font-bold hover:bg-amber-500"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
