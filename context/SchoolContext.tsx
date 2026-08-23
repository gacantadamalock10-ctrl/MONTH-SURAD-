import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, Role, Language, ThemeMode, AccentColor, Student, Teacher, 
  ClassGrade, Subject, AttendanceRecord, Exam, ExamResult, 
  TimetableSlot, Homework, HomeworkSubmission, Announcement, 
  SchoolEvent, FeeRecord, PaymentTransaction, NotificationItem, SchoolSettings 
} from '../types';
import { 
  initialSchoolSettings, initialUsers, initialStudents, 
  initialTeachers, initialClasses, initialSubjects, 
  initialAttendanceRecords, initialExams, initialExamResults, 
  initialTimetableSlots, initialHomework, initialHomeworkSubmissions, 
  initialAnnouncements, initialSchoolEvents, initialFeeRecords, 
  initialPaymentTransactions, initialNotifications 
} from '../services/initialData';
import { translations } from '../services/translations';

interface SchoolContextType {
  // Auth & User
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Language & Theme
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
  dir: 'ltr' | 'rtl';
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  accentColor: AccentColor;
  setAccentColor: (color: AccentColor) => void;

  // Global UI State & Modals
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  selectedStudent: Student | null;
  setSelectedStudent: (student: Student | null) => void;
  reportCardStudent: Student | null;
  setReportCardStudent: (student: Student | null) => void;
  selectedReceipt: PaymentTransaction | null;
  setSelectedReceipt: (receipt: PaymentTransaction | null) => void;
  selectedChildId: string;
  setSelectedChildId: (id: string) => void;

  // PWA & Network Status
  isOnline: boolean;
  canInstallPwa: boolean;
  triggerPwaInstall: () => Promise<void>;
  dismissPwaBanner: () => void;
  showPwaBanner: boolean;

  // Data Collections
  students: Student[];
  teachers: Teacher[];
  classes: ClassGrade[];
  subjects: Subject[];
  attendanceRecords: AttendanceRecord[];
  exams: Exam[];
  examResults: ExamResult[];
  timetableSlots: TimetableSlot[];
  homeworkList: Homework[];
  homeworkSubmissions: HomeworkSubmission[];
  announcements: Announcement[];
  events: SchoolEvent[];
  feeRecords: FeeRecord[];
  paymentTransactions: PaymentTransaction[];
  notifications: NotificationItem[];
  schoolSettings: SchoolSettings;

  // Data Mutations
  addStudent: (student: Omit<Student, 'id' | 'studentId' | 'attendancePercentage' | 'gpa'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  addTeacher: (teacher: Omit<Teacher, 'id' | 'teacherId'>) => void;
  updateTeacher: (teacher: Teacher) => void;
  deleteTeacher: (id: string) => void;
  addClass: (cls: Omit<ClassGrade, 'id'>) => void;
  addSubject: (subj: Omit<Subject, 'id'>) => void;
  markAttendance: (record: Omit<AttendanceRecord, 'id'>) => void;
  bulkMarkAttendance: (records: Omit<AttendanceRecord, 'id'>[]) => void;
  addExam: (exam: Omit<Exam, 'id'>) => void;
  saveExamResult: (result: Omit<ExamResult, 'id'>) => void;
  addHomework: (hw: Omit<Homework, 'id'>) => void;
  submitHomework: (submission: Omit<HomeworkSubmission, 'id'>) => void;
  gradeHomeworkSubmission: (id: string, score: number, feedback: string) => void;
  addAnnouncement: (anc: Omit<Announcement, 'id'>) => void;
  toggleEventRsvp: (eventId: string) => void;
  recordPayment: (payment: Omit<PaymentTransaction, 'id' | 'receiptNumber'>) => PaymentTransaction;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateSchoolSettings: (settings: SchoolSettings) => void;
  resetAllData: () => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

const LOCAL_STORAGE_PREFIX = 'smart_school_';

function getStoredItem<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(LOCAL_STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed saving to localStorage', e);
  }
}

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(() => 
    getStoredItem<User | null>('currentUser', initialUsers[0]) // Default logged in as Principal Sarah Carter (Admin)
  );
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Preferences
  const [language, setLanguageState] = useState<Language>(() => 
    getStoredItem<Language>('language', 'en')
  );
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => 
    getStoredItem<ThemeMode>('themeMode', 'light')
  );
  const [accentColor, setAccentColorState] = useState<AccentColor>(() => 
    getStoredItem<AccentColor>('accentColor', 'blue')
  );

  // UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [reportCardStudent, setReportCardStudent] = useState<Student | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentTransaction | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string>('STU-2026-001');

  // Network & PWA
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPwaBanner, setShowPwaBanner] = useState<boolean>(false);

  // Collections
  const [students, setStudents] = useState<Student[]>(() => getStoredItem('students', initialStudents));
  const [teachers, setTeachers] = useState<Teacher[]>(() => getStoredItem('teachers', initialTeachers));
  const [classes, setClasses] = useState<ClassGrade[]>(() => getStoredItem('classes', initialClasses));
  const [subjects, setSubjects] = useState<Subject[]>(() => getStoredItem('subjects', initialSubjects));
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => getStoredItem('attendance', initialAttendanceRecords));
  const [exams, setExams] = useState<Exam[]>(() => getStoredItem('exams', initialExams));
  const [examResults, setExamResults] = useState<ExamResult[]>(() => getStoredItem('examResults', initialExamResults));
  const [timetableSlots, setTimetableSlots] = useState<TimetableSlot[]>(() => getStoredItem('timetable', initialTimetableSlots));
  const [homeworkList, setHomeworkList] = useState<Homework[]>(() => getStoredItem('homework', initialHomework));
  const [homeworkSubmissions, setHomeworkSubmissions] = useState<HomeworkSubmission[]>(() => getStoredItem('hw_submissions', initialHomeworkSubmissions));
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => getStoredItem('announcements', initialAnnouncements));
  const [events, setEvents] = useState<SchoolEvent[]>(() => getStoredItem('events', initialSchoolEvents));
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>(() => getStoredItem('fees', initialFeeRecords));
  const [paymentTransactions, setPaymentTransactions] = useState<PaymentTransaction[]>(() => getStoredItem('payments', initialPaymentTransactions));
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => getStoredItem('notifications', initialNotifications));
  const [schoolSettings, setSchoolSettings] = useState<SchoolSettings>(() => getStoredItem('settings', initialSchoolSettings));

  // Sync to storage
  useEffect(() => setStoredItem('currentUser', currentUser), [currentUser]);
  useEffect(() => setStoredItem('students', students), [students]);
  useEffect(() => setStoredItem('teachers', teachers), [teachers]);
  useEffect(() => setStoredItem('classes', classes), [classes]);
  useEffect(() => setStoredItem('subjects', subjects), [subjects]);
  useEffect(() => setStoredItem('attendance', attendanceRecords), [attendanceRecords]);
  useEffect(() => setStoredItem('exams', exams), [exams]);
  useEffect(() => setStoredItem('examResults', examResults), [examResults]);
  useEffect(() => setStoredItem('timetable', timetableSlots), [timetableSlots]);
  useEffect(() => setStoredItem('homework', homeworkList), [homeworkList]);
  useEffect(() => setStoredItem('hw_submissions', homeworkSubmissions), [homeworkSubmissions]);
  useEffect(() => setStoredItem('announcements', announcements), [announcements]);
  useEffect(() => setStoredItem('events', events), [events]);
  useEffect(() => setStoredItem('fees', feeRecords), [feeRecords]);
  useEffect(() => setStoredItem('payments', paymentTransactions), [paymentTransactions]);
  useEffect(() => setStoredItem('notifications', notifications), [notifications]);
  useEffect(() => setStoredItem('settings', schoolSettings), [schoolSettings]);

  // Online / Offline Listeners
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // PWA Install Prompt Listener & Service Worker Registration
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(err => {
        console.log('SW registration error:', err);
      });
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPwaBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  // Theme and Direction effects
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    setStoredItem('themeMode', themeMode);
  }, [themeMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (language === 'ar') {
      root.setAttribute('dir', 'rtl');
      root.setAttribute('lang', 'ar');
    } else {
      root.setAttribute('dir', 'ltr');
      root.setAttribute('lang', language);
    }
    setStoredItem('language', language);
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const setThemeMode = (mode: ThemeMode) => setThemeModeState(mode);
  const setAccentColor = (col: AccentColor) => {
    setAccentColorState(col);
    setStoredItem('accentColor', col);
  };

  const login = (user: User) => {
    setCurrentUser(user);
    setActiveTab('dashboard');
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchRole = (role: Role) => {
    const matchedUser = initialUsers.find(u => u.role === role);
    if (matchedUser) {
      setCurrentUser(matchedUser);
      setActiveTab('dashboard');
    }
  };

  const triggerPwaInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowPwaBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      alert('To install Smart School on iOS or Desktop:\n1. Tap the Share button in Safari / Browser menu\n2. Select "Add to Home Screen"');
    }
  };

  const dismissPwaBanner = () => {
    setShowPwaBanner(false);
  };

  // CRUD Implementations
  const addStudent = (studentData: Omit<Student, 'id' | 'studentId' | 'attendancePercentage' | 'gpa'>) => {
    const newIdNum = students.length + 1;
    const newStudentId = `STU-2026-${String(newIdNum).padStart(3, '0')}`;
    const newStudent: Student = {
      ...studentData,
      id: `std-${Date.now()}`,
      studentId: newStudentId,
      attendancePercentage: 100,
      gpa: 4.0,
      status: 'active'
    };
    setStudents(prev => [newStudent, ...prev]);

    // Add notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'New Student Registered',
        message: `${newStudent.fullName} was enrolled in ${newStudent.className}-${newStudent.section}.`,
        type: 'announcement',
        read: false,
        timestamp: 'Just now',
        linkTab: 'students'
      },
      ...prev
    ]);
  };

  const updateStudent = (updated: Student) => {
    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const addTeacher = (teacherData: Omit<Teacher, 'id' | 'teacherId'>) => {
    const newTeacherId = `TCH-${String(teachers.length + 1).padStart(3, '0')}`;
    const newTeacher: Teacher = {
      ...teacherData,
      id: `tch-${Date.now()}`,
      teacherId: newTeacherId
    };
    setTeachers(prev => [newTeacher, ...prev]);
  };

  const updateTeacher = (updated: Teacher) => {
    setTeachers(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const deleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  };

  const addClass = (clsData: Omit<ClassGrade, 'id'>) => {
    const newClass: ClassGrade = {
      ...clsData,
      id: `cls-${Date.now()}`
    };
    setClasses(prev => [...prev, newClass]);
  };

  const addSubject = (subjData: Omit<Subject, 'id'>) => {
    const newSubj: Subject = {
      ...subjData,
      id: `sub-${Date.now()}`
    };
    setSubjects(prev => [...prev, newSubj]);
  };

  const markAttendance = (record: Omit<AttendanceRecord, 'id'>) => {
    const newRecord: AttendanceRecord = {
      ...record,
      id: `att-${Date.now()}`
    };
    setAttendanceRecords(prev => [newRecord, ...prev.filter(r => !(r.date === record.date && r.studentId === record.studentId))]);
  };

  const bulkMarkAttendance = (records: Omit<AttendanceRecord, 'id'>[]) => {
    const newRecords = records.map((r, i) => ({
      ...r,
      id: `att-${Date.now()}-${i}`
    }));
    const date = records[0]?.date;
    const classId = records[0]?.classId;
    setAttendanceRecords(prev => [
      ...newRecords,
      ...prev.filter(r => !(r.date === date && r.classId === classId))
    ]);
  };

  const addExam = (examData: Omit<Exam, 'id'>) => {
    const newExam: Exam = {
      ...examData,
      id: `exm-${Date.now()}`
    };
    setExams(prev => [newExam, ...prev]);
  };

  const saveExamResult = (resultData: Omit<ExamResult, 'id'>) => {
    const newResult: ExamResult = {
      ...resultData,
      id: `res-${Date.now()}`
    };
    setExamResults(prev => [newResult, ...prev.filter(r => !(r.examId === resultData.examId && r.studentId === resultData.studentId))]);
  };

  const addHomework = (hwData: Omit<Homework, 'id'>) => {
    const newHw: Homework = {
      ...hwData,
      id: `hw-${Date.now()}`
    };
    setHomeworkList(prev => [newHw, ...prev]);
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: `New Assignment: ${newHw.subjectName}`,
        message: `${newHw.title} due on ${newHw.dueDate}`,
        type: 'homework',
        read: false,
        timestamp: 'Just now',
        linkTab: 'homework'
      },
      ...prev
    ]);
  };

  const submitHomework = (submissionData: Omit<HomeworkSubmission, 'id'>) => {
    const newSub: HomeworkSubmission = {
      ...submissionData,
      id: `sub-${Date.now()}`
    };
    setHomeworkSubmissions(prev => [newSub, ...prev.filter(s => !(s.homeworkId === submissionData.homeworkId && s.studentId === submissionData.studentId))]);
  };

  const gradeHomeworkSubmission = (id: string, score: number, feedback: string) => {
    setHomeworkSubmissions(prev => prev.map(s => s.id === id ? { ...s, status: 'graded', score, feedback } : s));
  };

  const addAnnouncement = (ancData: Omit<Announcement, 'id'>) => {
    const newAnc: Announcement = {
      ...ancData,
      id: `anc-${Date.now()}`
    };
    setAnnouncements(prev => [newAnc, ...prev]);
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: `Announcement: ${newAnc.title}`,
        message: newAnc.content.substring(0, 80) + '...',
        type: 'announcement',
        read: false,
        timestamp: 'Just now',
        linkTab: 'announcements'
      },
      ...prev
    ]);
  };

  const toggleEventRsvp = (eventId: string) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        const isRsvp = !evt.isUserRsvp;
        return {
          ...evt,
          isUserRsvp: isRsvp,
          rsvpCount: isRsvp ? evt.rsvpCount + 1 : Math.max(0, evt.rsvpCount - 1)
        };
      }
      return evt;
    }));
  };

  const recordPayment = (paymentData: Omit<PaymentTransaction, 'id' | 'receiptNumber'>) => {
    const receiptNum = `RCP-2026-${String(paymentTransactions.length + 894).padStart(4, '0')}`;
    const newTxn: PaymentTransaction = {
      ...paymentData,
      id: `txn-${Date.now()}`,
      receiptNumber: receiptNum,
      status: 'completed'
    };

    // Update fee record
    setFeeRecords(prev => prev.map(fee => {
      if (fee.id === paymentData.feeRecordId || (fee.studentId === paymentData.studentId && fee.remainingBalance > 0)) {
        const newPaid = fee.paidAmount + paymentData.amount;
        const newRem = Math.max(0, fee.totalAmount - newPaid);
        return {
          ...fee,
          paidAmount: newPaid,
          remainingBalance: newRem,
          status: newRem === 0 ? 'paid' : 'pending'
        };
      }
      return fee;
    }));

    setPaymentTransactions(prev => [newTxn, ...prev]);
    setSelectedReceipt(newTxn);

    // Notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: `Payment Receipt: ${receiptNum}`,
        message: `Successfully received $${paymentData.amount} via ${paymentData.paymentMethod} for ${paymentData.studentName}.`,
        type: 'fee',
        read: false,
        timestamp: 'Just now',
        linkTab: 'fees'
      },
      ...prev
    ]);

    return newTxn;
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const updateSchoolSettings = (settings: SchoolSettings) => {
    setSchoolSettings(settings);
  };

  const resetAllData = () => {
    localStorage.clear();
    setStudents(initialStudents);
    setTeachers(initialTeachers);
    setClasses(initialClasses);
    setSubjects(initialSubjects);
    setAttendanceRecords(initialAttendanceRecords);
    setExams(initialExams);
    setExamResults(initialExamResults);
    setTimetableSlots(initialTimetableSlots);
    setHomeworkList(initialHomework);
    setHomeworkSubmissions(initialHomeworkSubmissions);
    setAnnouncements(initialAnnouncements);
    setEvents(initialSchoolEvents);
    setFeeRecords(initialFeeRecords);
    setPaymentTransactions(initialPaymentTransactions);
    setNotifications(initialNotifications);
    setSchoolSettings(initialSchoolSettings);
    setCurrentUser(initialUsers[0]);
  };

  const t = translations[language] || translations['en'];
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <SchoolContext.Provider value={{
      currentUser,
      login,
      logout,
      switchRole,
      activeTab,
      setActiveTab,
      language,
      setLanguage,
      t,
      dir,
      themeMode,
      setThemeMode,
      accentColor,
      setAccentColor,
      searchQuery,
      setSearchQuery,
      isSearchOpen,
      setIsSearchOpen,
      selectedStudent,
      setSelectedStudent,
      reportCardStudent,
      setReportCardStudent,
      selectedReceipt,
      setSelectedReceipt,
      selectedChildId,
      setSelectedChildId,
      isOnline,
      canInstallPwa: !!deferredPrompt,
      triggerPwaInstall,
      dismissPwaBanner,
      showPwaBanner,
      students,
      teachers,
      classes,
      subjects,
      attendanceRecords,
      exams,
      examResults,
      timetableSlots,
      homeworkList,
      homeworkSubmissions,
      announcements,
      events,
      feeRecords,
      paymentTransactions,
      notifications,
      schoolSettings,
      addStudent,
      updateStudent,
      deleteStudent,
      addTeacher,
      updateTeacher,
      deleteTeacher,
      addClass,
      addSubject,
      markAttendance,
      bulkMarkAttendance,
      addExam,
      saveExamResult,
      addHomework,
      submitHomework,
      gradeHomeworkSubmission,
      addAnnouncement,
      toggleEventRsvp,
      recordPayment,
      markNotificationRead,
      markAllNotificationsRead,
      updateSchoolSettings,
      resetAllData
    }}>
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};
