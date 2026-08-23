import React, { useEffect, useState } from 'react';
import { GraduationCap, Sparkles, BookOpen } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const { schoolSettings } = useSchool();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinish, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 250);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between p-8 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white select-none">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top spacer */}
      <div className="w-full flex justify-end">
        <button
          onClick={onFinish}
          className="text-xs font-semibold text-slate-400 hover:text-white px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm cursor-pointer transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Center Animated Logo & Branding */}
      <div className="flex flex-col items-center text-center space-y-6 max-w-sm z-10">
        <div className="relative">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-blue-500/40 ring-4 ring-white/10 animate-pulse">
            <GraduationCap className="w-14 h-14 sm:w-16 sm:h-16 text-white transform -rotate-6" />
          </div>
          <div className="absolute -top-2 -right-2 p-1.5 rounded-xl bg-amber-400 text-slate-950 shadow-lg">
            <Sparkles className="w-4 h-4 fill-slate-950" />
          </div>
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white drop-shadow-sm">
            Smart School
          </h1>
          <p className="text-xs sm:text-sm text-blue-200/80 font-medium mt-1">
            Enterprise Mobile Academic & Campus Management PWA
          </p>
        </div>

        {/* Loading Progress Bar */}
        <div className="w-full max-w-xs space-y-2">
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>Loading database & offline modules...</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="text-center text-xs text-slate-500 font-medium z-10">
        <p className="text-[11px] text-slate-400">Trilingual System • English • Soomaali • العربية</p>
        <p className="text-[10px] text-slate-500 mt-1">Smart School OS • Version 4.8 Pro</p>
      </div>
    </div>
  );
};
