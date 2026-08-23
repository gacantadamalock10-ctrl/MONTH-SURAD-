import React, { useState } from 'react';
import { 
  Settings, Globe, Moon, Sun, Palette, Bell, Shield, 
  Database, RefreshCw, Save, CheckCircle2, GraduationCap 
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Language, ThemeMode, AccentColor } from '../../types';

export const SettingsModule: React.FC = () => {
  const { 
    t, language, setLanguage, themeMode, setThemeMode, 
    accentColor, setAccentColor, schoolSettings, updateSchoolSettings, 
    resetDatabase 
  } = useSchool();

  const [schoolName, setSchoolName] = useState(schoolSettings.schoolName);
  const [academicYear, setAcademicYear] = useState(schoolSettings.academicYear);
  const [currentTerm, setCurrentTerm] = useState(schoolSettings.currentTerm);
  const [phone, setPhone] = useState(schoolSettings.phone);
  const [email, setEmail] = useState(schoolSettings.email);
  const [address, setAddress] = useState(schoolSettings.address);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const colors: { id: AccentColor; name: string; bg: string }[] = [
    { id: 'blue', name: 'Royal Blue', bg: 'bg-blue-600' },
    { id: 'emerald', name: 'Emerald Green', bg: 'bg-emerald-600' },
    { id: 'violet', name: 'Deep Violet', bg: 'bg-violet-600' },
    { id: 'amber', name: 'Warm Amber', bg: 'bg-amber-600' },
    { id: 'rose', name: 'Rose Red', bg: 'bg-rose-600' },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateSchoolSettings({
      schoolName,
      academicYear,
      currentTerm,
      phone,
      email,
      address
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-blue-600" />
          {t.settings} & System Configuration
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Personalize themes, language preference, institution profile, and database backups.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          School settings updated and saved permanently!
        </div>
      )}

      {/* 1. Appearance & Theme Customizer */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Palette className="w-4 h-4 text-blue-600" />
          {t.theme} & Visual Customization
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Dark / Light Toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Display Mode</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setThemeMode('light')}
                className={`flex-1 p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                  themeMode === 'light'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-600 ring-2 ring-blue-600/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
                {t.lightMode}
              </button>

              <button
                type="button"
                onClick={() => setThemeMode('dark')}
                className={`flex-1 p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                  themeMode === 'dark'
                    ? 'border-blue-600 bg-slate-800 text-white ring-2 ring-blue-600/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Moon className="w-4 h-4 text-blue-400" />
                {t.darkMode}
              </button>
            </div>
          </div>

          {/* Accent Color Palette */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Primary Accent Color</label>
            <div className="flex items-center gap-2.5">
              {colors.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setAccentColor(c.id)}
                  title={c.name}
                  className={`w-9 h-9 rounded-2xl ${c.bg} transition-all transform cursor-pointer ${
                    accentColor === c.id ? 'ring-4 ring-slate-900 dark:ring-white scale-110' : 'opacity-80 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Language & Localization (English, Somali, Arabic RTL) */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-600" />
          {t.language} & Localization (Trilingual System)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
              language === 'en'
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <span>🇬🇧 English</span>
            {language === 'en' && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
          </button>

          <button
            type="button"
            onClick={() => setLanguage('so')}
            className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
              language === 'so'
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <span>🇸🇴 Soomaali</span>
            {language === 'so' && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
          </button>

          <button
            type="button"
            onClick={() => setLanguage('ar')}
            className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-bold font-arabic transition-all cursor-pointer ${
              language === 'ar'
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <span>🇸🇦 العربية (RTL)</span>
            {language === 'ar' && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
          </button>
        </div>
      </div>

      {/* 3. School Profile Information */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-indigo-600" />
          School Institutional Profile
        </h3>

        <form onSubmit={handleSaveProfile} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold mb-1">School Name</label>
            <input
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Academic Year</label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Current Term / Semester</label>
              <input
                type="text"
                value={currentTerm}
                onChange={(e) => setCurrentTerm(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Official Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Official Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Campus Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 shadow-md shadow-blue-500/20 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {t.save} Settings
            </button>
          </div>
        </form>
      </div>

      {/* 4. Reset & Backup Local Database */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-red-500" />
            Reset Local App Data
          </h4>
          <p className="text-xs text-slate-500">
            Restore sample students, teachers, classes, exams, and attendance records to initial demo state.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm('Are you sure you want to reload default school data?')) {
              resetDatabase();
            }
          }}
          className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-950 text-red-600 dark:text-red-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          Reset Demo Data
        </button>
      </div>
    </div>
  );
};
