import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, Wifi } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const OfflineBanner: React.FC = () => {
  const { isOnline, t } = useSchool();

  if (isOnline) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-amber-600 text-white px-4 py-2 text-xs font-semibold flex items-center justify-center gap-2 shadow-lg"
      >
        <WifiOff className="w-4 h-4 animate-pulse" />
        <span>{t.offlineNotice}</span>
      </motion.div>
    </AnimatePresence>
  );
};
