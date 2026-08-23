export type Role = 'admin' | 'teacher' | 'student' | 'parent';

export type Language = 'en' | 'so' | 'ar';
export type ThemeMode = 'light' | 'dark';
export type AccentColor = 'blue' | 'emerald' | 'indigo' | 'purple' | 'amber';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  avatar?: string;
  studentId?: string; // If student
  teacherId?: string; // If teacher
  parentId?: string;  // If parent
  childrenIds?: string[]; // Linked student IDs for parent
  createdAt: string;
}

export interface Student {
  id: string;
  studentId: string; // e.g. STU-2026-0101
  fullName: string;
  dob: string;
  gender: 'Male' | 'Female';
  phone: string;
  email: string;
  address: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  classId: string;
  className: string;
  section: string;
  admissionDate: string;
  photoUrl: string;
  emergencyContact: string;
  bloodGroup: string;
  previousSchool: string;
  attendancePercentage: number;
  gpa: number;
  status: 'active' | 'graduated' | 'transferred' | 'suspended';
}

export interface Teacher {
  id: string;
  teacherId: string; // e.g. TCH-2026-004
  fullName: string;
  photoUrl: string;
  phone: string;
  email: string;
  subject: string;
  classesAssigned: string[];
  experience: number; // years
  address: string;
  qualification: string;
  joinDate: string;
}

export interface ClassGrade {
  id: string;
  name: string; // 'Grade 10', etc.
  gradeNumber: number;
  sections: string[]; // ['A', 'B', 'C']
  classTeacherId?: string;
  classTeacherName?: string;
  studentCount: number;
  capacity: number;
  roomNumber: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  teacherId?: string;
  teacherName?: string;
  classIds: string[]; // Classes where this is taught
  weeklyPeriods: number;
  description?: string;
  icon?: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  classId: string;
  studentId: string;
  studentName: string;
  status: AttendanceStatus;
  remarks?: string;
  markedBy?: string;
}

export interface Exam {
  id: string;
  title: string;
  term: string;
  academicYear: string;
  classId: string;
  className: string;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface SubjectMark {
  subjectId: string;
  subjectName: string;
  maxMarks: number;
  obtainedMarks: number;
  grade: string;
  remarks?: string;
}

export interface ExamResult {
  id: string;
  examId: string;
  examTitle: string;
  studentId: string;
  studentName: string;
  classId: string;
  className: string;
  subjectMarks: SubjectMark[];
  totalMax: number;
  totalObtained: number;
  percentage: number;
  overallGrade: string;
  rank?: number;
  teacherRemarks?: string;
  publishedDate: string;
}

export interface TimetableSlot {
  id: string;
  classId: string;
  className: string;
  section: string;
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  periodNumber: number;
  startTime: string;
  endTime: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  room: string;
}

export interface Homework {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  subjectName: string;
  classId: string;
  className: string;
  teacherId: string;
  teacherName: string;
  assignedDate: string;
  dueDate: string;
  maxPoints: number;
  attachments?: { name: string; size: string; type: string }[];
}

export interface HomeworkSubmission {
  id: string;
  homeworkId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  content: string;
  status: 'pending' | 'submitted' | 'graded';
  score?: number;
  feedback?: string;
  attachmentName?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'exam' | 'holiday' | 'emergency' | 'event';
  targetAudience: 'all' | 'students' | 'teachers' | 'parents';
  publishedAt: string;
  authorName: string;
  authorRole: string;
  isPinned?: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: 'sports' | 'academic' | 'cultural' | 'meeting' | 'holiday';
  rsvpCount: number;
  isUserRsvp?: boolean;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  className: string;
  feeType: 'Tuition Fee' | 'Transport' | 'Lab & Library' | 'Examination' | 'Uniform & Books';
  totalAmount: number;
  paidAmount: number;
  remainingBalance: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  term: string;
}

export interface PaymentTransaction {
  id: string;
  receiptNumber: string;
  feeRecordId: string;
  studentId: string;
  studentName: string;
  amount: number;
  paymentMethod: 'EVC Plus' | 'Zaad Service' | 'Sahal' | 'Bank Transfer' | 'Credit Card' | 'Cash';
  transactionReference: string;
  date: string;
  receivedBy: string;
  status: 'completed' | 'pending';
}

export interface NotificationItem {
  id: string;
  userId?: string;
  targetRole?: Role | 'all';
  title: string;
  message: string;
  type: 'announcement' | 'exam' | 'homework' | 'fee' | 'attendance' | 'event';
  read: boolean;
  timestamp: string;
  linkTab?: string;
}

export interface SchoolSettings {
  schoolName: string;
  schoolMotto: string;
  schoolLogo: string;
  academicYear: string;
  currentTerm: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  principalName: string;
}
