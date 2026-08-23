import { 
  Student, Teacher, ClassGrade, Subject, AttendanceRecord, 
  Exam, ExamResult, TimetableSlot, Homework, HomeworkSubmission, 
  Announcement, SchoolEvent, FeeRecord, PaymentTransaction, 
  NotificationItem, SchoolSettings, User 
} from '../types';

export const initialSchoolSettings: SchoolSettings = {
  schoolName: 'Smart School International',
  schoolMotto: 'Empowering Minds, Inspiring Futures',
  schoolLogo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=150&auto=format&fit=crop&q=80',
  academicYear: '2025 - 2026',
  currentTerm: 'Term 2 (Spring)',
  address: 'K4 Square, Airport Road, Mogadishu & Global Online Portal',
  phone: '+252 61 555 0192 / +1 (800) 555-0199',
  email: 'info@smartschool.edu',
  website: 'https://smartschool.edu',
  principalName: 'Dr. Sarah Carter, Ph.D.'
};

export const initialUsers: User[] = [
  {
    id: 'usr-admin-1',
    name: 'Dr. Sarah Carter',
    email: 'admin@smartschool.edu',
    phone: '+252 61 555 0100',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-01-10'
  },
  {
    id: 'usr-teacher-1',
    name: 'Mr. Ahmed Jama',
    email: 'ahmed.jama@smartschool.edu',
    phone: '+252 61 555 0122',
    role: 'teacher',
    teacherId: 'TCH-001',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-01-15'
  },
  {
    id: 'usr-student-1',
    name: 'Amina Mohamed',
    email: 'amina.m@student.smartschool.edu',
    phone: '+252 61 555 0188',
    role: 'student',
    studentId: 'STU-2026-001',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-09-01'
  },
  {
    id: 'usr-parent-1',
    name: 'Hassan Ali',
    email: 'hassan.ali@gmail.com',
    phone: '+252 61 555 0199',
    role: 'parent',
    childrenIds: ['STU-2026-001', 'STU-2026-004'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-09-01'
  }
];

export const initialStudents: Student[] = [
  {
    id: 'std-1',
    studentId: 'STU-2026-001',
    fullName: 'Amina Mohamed',
    dob: '2009-04-14',
    gender: 'Female',
    phone: '+252 61 555 0188',
    email: 'amina.m@student.smartschool.edu',
    address: 'Wadajir District, Mogadishu',
    parentName: 'Hassan Ali',
    parentPhone: '+252 61 555 0199',
    parentEmail: 'hassan.ali@gmail.com',
    classId: 'cls-10',
    className: 'Grade 10',
    section: 'A',
    admissionDate: '2023-09-05',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    emergencyContact: '+252 61 555 0199 (Father)',
    bloodGroup: 'O+',
    previousSchool: 'Al-Nour Academy',
    attendancePercentage: 96.5,
    gpa: 3.92,
    status: 'active'
  },
  {
    id: 'std-2',
    studentId: 'STU-2026-002',
    fullName: 'Khadar Abdi Warsame',
    dob: '2009-08-22',
    gender: 'Male',
    phone: '+252 61 555 0244',
    email: 'khadar.abdi@student.smartschool.edu',
    address: 'Hodan District, Mogadishu',
    parentName: 'Abdi Warsame',
    parentPhone: '+252 61 555 0240',
    parentEmail: 'abdi.warsame@gmail.com',
    classId: 'cls-10',
    className: 'Grade 10',
    section: 'A',
    admissionDate: '2023-09-05',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    emergencyContact: '+252 61 555 0240 (Father)',
    bloodGroup: 'A+',
    previousSchool: 'Somali International School',
    attendancePercentage: 92.0,
    gpa: 3.75,
    status: 'active'
  },
  {
    id: 'std-3',
    studentId: 'STU-2026-003',
    fullName: 'Zahra Omar Nur',
    dob: '2008-11-03',
    gender: 'Female',
    phone: '+252 61 555 0311',
    email: 'zahra.nur@student.smartschool.edu',
    address: 'Hamar Weyne, Mogadishu',
    parentName: 'Omar Nur',
    parentPhone: '+252 61 555 0300',
    parentEmail: 'omar.nur@outlook.com',
    classId: 'cls-11',
    className: 'Grade 11',
    section: 'B',
    admissionDate: '2022-09-01',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    emergencyContact: '+252 61 555 0300',
    bloodGroup: 'B+',
    previousSchool: 'Banadir High School',
    attendancePercentage: 98.2,
    gpa: 4.0,
    status: 'active'
  },
  {
    id: 'std-4',
    studentId: 'STU-2026-004',
    fullName: 'Liban Hassan',
    dob: '2013-05-19',
    gender: 'Male',
    phone: '+252 61 555 0199',
    email: 'liban.hassan@student.smartschool.edu',
    address: 'Wadajir District, Mogadishu',
    parentName: 'Hassan Ali',
    parentPhone: '+252 61 555 0199',
    parentEmail: 'hassan.ali@gmail.com',
    classId: 'cls-6',
    className: 'Grade 6',
    section: 'B',
    admissionDate: '2024-09-02',
    photoUrl: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=300&auto=format&fit=crop&q=80',
    emergencyContact: '+252 61 555 0199',
    bloodGroup: 'O+',
    previousSchool: 'Smart Junior Primary',
    attendancePercentage: 94.0,
    gpa: 3.8,
    status: 'active'
  },
  {
    id: 'std-5',
    studentId: 'STU-2026-005',
    fullName: 'Farhan Yasin Farah',
    dob: '2007-02-17',
    gender: 'Male',
    phone: '+252 61 555 0411',
    email: 'farhan.yasin@student.smartschool.edu',
    address: 'Shibis District, Mogadishu',
    parentName: 'Yasin Farah',
    parentPhone: '+252 61 555 0400',
    parentEmail: 'yasin.farah@gmail.com',
    classId: 'cls-12',
    className: 'Grade 12',
    section: 'A',
    admissionDate: '2021-09-01',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80',
    emergencyContact: '+252 61 555 0400',
    bloodGroup: 'AB+',
    previousSchool: 'Horn of Africa Academy',
    attendancePercentage: 91.5,
    gpa: 3.65,
    status: 'active'
  },
  {
    id: 'std-6',
    studentId: 'STU-2026-006',
    fullName: 'Sumaya Bashir',
    dob: '2010-09-30',
    gender: 'Female',
    phone: '+252 61 555 0522',
    email: 'sumaya.bashir@student.smartschool.edu',
    address: 'Karaan District, Mogadishu',
    parentName: 'Bashir Duale',
    parentPhone: '+252 61 555 0500',
    parentEmail: 'b.duale@gmail.com',
    classId: 'cls-9',
    className: 'Grade 9',
    section: 'A',
    admissionDate: '2024-09-01',
    photoUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80',
    emergencyContact: '+252 61 555 0500',
    bloodGroup: 'O-',
    previousSchool: 'Puntland Model School',
    attendancePercentage: 97.0,
    gpa: 3.88,
    status: 'active'
  }
];

export const initialTeachers: Teacher[] = [
  {
    id: 'tch-1',
    teacherId: 'TCH-001',
    fullName: 'Mr. Ahmed Jama',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    phone: '+252 61 555 0122',
    email: 'ahmed.jama@smartschool.edu',
    subject: 'Mathematics & Physics',
    classesAssigned: ['Grade 10-A', 'Grade 11-B', 'Grade 12-A'],
    experience: 9,
    address: 'Waberi, Mogadishu',
    qualification: 'M.Sc. Applied Mathematics & Physics',
    joinDate: '2019-08-15'
  },
  {
    id: 'tch-2',
    teacherId: 'TCH-002',
    fullName: 'Ms. Fatima Aden',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80',
    phone: '+252 61 555 0133',
    email: 'fatima.aden@smartschool.edu',
    subject: 'Somali Language & Literature',
    classesAssigned: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A'],
    experience: 7,
    address: 'Hodan, Mogadishu',
    qualification: 'B.A. Somali Linguistics & Literature',
    joinDate: '2021-02-01'
  },
  {
    id: 'tch-3',
    teacherId: 'TCH-003',
    fullName: 'Sheikh Mohamed Osman',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80',
    phone: '+252 61 555 0144',
    email: 'm.osman@smartschool.edu',
    subject: 'Islamic Studies & Arabic',
    classesAssigned: ['Grade 8-A', 'Grade 9-B', 'Grade 10-A', 'Grade 12-A'],
    experience: 12,
    address: 'Hamar Jajab, Mogadishu',
    qualification: 'M.A. Islamic Jurisprudence & Arabic',
    joinDate: '2018-09-01'
  },
  {
    id: 'tch-4',
    teacherId: 'TCH-004',
    fullName: 'Dr. Michael Chen',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    phone: '+252 61 555 0155',
    email: 'michael.chen@smartschool.edu',
    subject: 'Computer Science & ICT',
    classesAssigned: ['Grade 9-A', 'Grade 10-A', 'Grade 11-B', 'Grade 12-A'],
    experience: 8,
    address: 'Airport Road Compound, Mogadishu',
    qualification: 'Ph.D. Computer Science',
    joinDate: '2022-01-10'
  },
  {
    id: 'tch-5',
    teacherId: 'TCH-005',
    fullName: 'Mrs. Halima Yusuf',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    phone: '+252 61 555 0166',
    email: 'halima.yusuf@smartschool.edu',
    subject: 'Chemistry & Biology',
    classesAssigned: ['Grade 10-A', 'Grade 11-A', 'Grade 12-B'],
    experience: 6,
    address: 'Yaakhshiid, Mogadishu',
    qualification: 'M.Sc. Biochemistry',
    joinDate: '2021-08-20'
  }
];

export const initialClasses: ClassGrade[] = [
  { id: 'cls-1', name: 'Grade 1', gradeNumber: 1, sections: ['A', 'B'], studentCount: 42, capacity: 60, roomNumber: 'Room 101' },
  { id: 'cls-2', name: 'Grade 2', gradeNumber: 2, sections: ['A', 'B'], studentCount: 45, capacity: 60, roomNumber: 'Room 102' },
  { id: 'cls-3', name: 'Grade 3', gradeNumber: 3, sections: ['A', 'B'], studentCount: 40, capacity: 60, roomNumber: 'Room 103' },
  { id: 'cls-4', name: 'Grade 4', gradeNumber: 4, sections: ['A', 'B', 'C'], studentCount: 55, capacity: 75, roomNumber: 'Room 104' },
  { id: 'cls-5', name: 'Grade 5', gradeNumber: 5, sections: ['A', 'B'], studentCount: 48, capacity: 60, roomNumber: 'Room 201' },
  { id: 'cls-6', name: 'Grade 6', gradeNumber: 6, sections: ['A', 'B'], classTeacherId: 'tch-2', classTeacherName: 'Ms. Fatima Aden', studentCount: 50, capacity: 60, roomNumber: 'Room 202' },
  { id: 'cls-7', name: 'Grade 7', gradeNumber: 7, sections: ['A', 'B'], studentCount: 52, capacity: 60, roomNumber: 'Room 203' },
  { id: 'cls-8', name: 'Grade 8', gradeNumber: 8, sections: ['A', 'B'], studentCount: 46, capacity: 60, roomNumber: 'Room 204' },
  { id: 'cls-9', name: 'Grade 9', gradeNumber: 9, sections: ['A', 'B', 'C'], studentCount: 68, capacity: 90, roomNumber: 'Room 301' },
  { id: 'cls-10', name: 'Grade 10', gradeNumber: 10, sections: ['A', 'B'], classTeacherId: 'tch-1', classTeacherName: 'Mr. Ahmed Jama', studentCount: 62, capacity: 70, roomNumber: 'Lab Hall 3' },
  { id: 'cls-11', name: 'Grade 11', gradeNumber: 11, sections: ['A', 'B'], classTeacherId: 'tch-5', classTeacherName: 'Mrs. Halima Yusuf', studentCount: 58, capacity: 70, roomNumber: 'Science Wing B' },
  { id: 'cls-12', name: 'Grade 12', gradeNumber: 12, sections: ['A', 'B'], classTeacherId: 'tch-4', classTeacherName: 'Dr. Michael Chen', studentCount: 54, capacity: 65, roomNumber: 'Senior Hall 1' },
];

export const initialSubjects: Subject[] = [
  { id: 'sub-1', name: 'Mathematics', code: 'MATH-10', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', classIds: ['cls-9', 'cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 6, icon: 'Calculator' },
  { id: 'sub-2', name: 'English Language', code: 'ENG-10', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', classIds: ['cls-9', 'cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 5, icon: 'BookOpen' },
  { id: 'sub-3', name: 'Somali Language & Literature', code: 'SOM-10', teacherId: 'tch-2', teacherName: 'Ms. Fatima Aden', classIds: ['cls-1', 'cls-2', 'cls-3', 'cls-4', 'cls-5', 'cls-6', 'cls-7', 'cls-8', 'cls-9', 'cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 4, icon: 'Feather' },
  { id: 'sub-4', name: 'Physics', code: 'PHY-10', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', classIds: ['cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 4, icon: 'Zap' },
  { id: 'sub-5', name: 'Chemistry', code: 'CHEM-10', teacherId: 'tch-5', teacherName: 'Mrs. Halima Yusuf', classIds: ['cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 4, icon: 'FlaskConical' },
  { id: 'sub-6', name: 'Biology', code: 'BIO-10', teacherId: 'tch-5', teacherName: 'Mrs. Halima Yusuf', classIds: ['cls-9', 'cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 4, icon: 'Dna' },
  { id: 'sub-7', name: 'Islamic Studies & Tarbiya', code: 'ISL-10', teacherId: 'tch-3', teacherName: 'Sheikh Mohamed Osman', classIds: ['cls-1', 'cls-2', 'cls-3', 'cls-4', 'cls-5', 'cls-6', 'cls-7', 'cls-8', 'cls-9', 'cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 4, icon: 'Moon' },
  { id: 'sub-8', name: 'Computer Science & AI', code: 'CS-10', teacherId: 'tch-4', teacherName: 'Dr. Michael Chen', classIds: ['cls-9', 'cls-10', 'cls-11', 'cls-12'], weeklyPeriods: 3, icon: 'Laptop' },
  { id: 'sub-9', name: 'Geography & History', code: 'SOC-10', teacherId: 'tch-2', teacherName: 'Ms. Fatima Aden', classIds: ['cls-7', 'cls-8', 'cls-9', 'cls-10'], weeklyPeriods: 3, icon: 'Globe' },
];

export const initialAttendanceRecords: AttendanceRecord[] = [
  { id: 'att-1', date: '2026-08-23', classId: 'cls-10', studentId: 'STU-2026-001', studentName: 'Amina Mohamed', status: 'present', markedBy: 'Mr. Ahmed Jama' },
  { id: 'att-2', date: '2026-08-23', classId: 'cls-10', studentId: 'STU-2026-002', studentName: 'Khadar Abdi Warsame', status: 'present', markedBy: 'Mr. Ahmed Jama' },
  { id: 'att-3', date: '2026-08-23', classId: 'cls-10', studentId: 'STU-2026-006', studentName: 'Sumaya Bashir', status: 'late', remarks: 'Bus delay 10 mins', markedBy: 'Mr. Ahmed Jama' },
  { id: 'att-4', date: '2026-08-22', classId: 'cls-10', studentId: 'STU-2026-001', studentName: 'Amina Mohamed', status: 'present', markedBy: 'Mr. Ahmed Jama' },
  { id: 'att-5', date: '2026-08-22', classId: 'cls-10', studentId: 'STU-2026-002', studentName: 'Khadar Abdi Warsame', status: 'absent', remarks: 'Sick note provided', markedBy: 'Mr. Ahmed Jama' },
  { id: 'att-6', date: '2026-08-21', classId: 'cls-10', studentId: 'STU-2026-001', studentName: 'Amina Mohamed', status: 'present', markedBy: 'Mr. Ahmed Jama' },
  { id: 'att-7', date: '2026-08-20', classId: 'cls-10', studentId: 'STU-2026-001', studentName: 'Amina Mohamed', status: 'present', markedBy: 'Mr. Ahmed Jama' },
  { id: 'att-8', date: '2026-08-19', classId: 'cls-10', studentId: 'STU-2026-001', studentName: 'Amina Mohamed', status: 'excused', remarks: 'Family event', markedBy: 'Mr. Ahmed Jama' },
];

export const initialExams: Exam[] = [
  {
    id: 'exm-1',
    title: 'Midterm Examination 2026',
    term: 'Term 2',
    academicYear: '2025-2026',
    classId: 'cls-10',
    className: 'Grade 10',
    startDate: '2026-09-15',
    endDate: '2026-09-22',
    status: 'upcoming'
  },
  {
    id: 'exm-2',
    title: 'Term 1 Final Comprehensive Exam',
    term: 'Term 1',
    academicYear: '2025-2026',
    classId: 'cls-10',
    className: 'Grade 10',
    startDate: '2026-01-10',
    endDate: '2026-01-20',
    status: 'completed'
  },
  {
    id: 'exm-3',
    title: 'Monthly Science & Math Quiz Assessment',
    term: 'Term 2',
    academicYear: '2025-2026',
    classId: 'cls-10',
    className: 'Grade 10',
    startDate: '2026-08-28',
    endDate: '2026-08-29',
    status: 'upcoming'
  }
];

export const initialExamResults: ExamResult[] = [
  {
    id: 'res-1',
    examId: 'exm-2',
    examTitle: 'Term 1 Final Comprehensive Exam',
    studentId: 'STU-2026-001',
    studentName: 'Amina Mohamed',
    classId: 'cls-10',
    className: 'Grade 10-A',
    subjectMarks: [
      { subjectId: 'sub-1', subjectName: 'Mathematics', maxMarks: 100, obtainedMarks: 98, grade: 'A+', remarks: 'Exceptional problem-solving skills' },
      { subjectId: 'sub-2', subjectName: 'English Language', maxMarks: 100, obtainedMarks: 95, grade: 'A+', remarks: 'Fluent essays and vocabulary' },
      { subjectId: 'sub-3', subjectName: 'Somali Literature', maxMarks: 100, obtainedMarks: 94, grade: 'A', remarks: 'Great literary critique' },
      { subjectId: 'sub-4', subjectName: 'Physics', maxMarks: 100, obtainedMarks: 92, grade: 'A', remarks: 'Strong theoretical grasp' },
      { subjectId: 'sub-5', subjectName: 'Chemistry', maxMarks: 100, obtainedMarks: 90, grade: 'A', remarks: 'Solid lab and analytical work' },
      { subjectId: 'sub-7', subjectName: 'Islamic Studies', maxMarks: 100, obtainedMarks: 99, grade: 'A+', remarks: 'Outstanding Quranic & Fiqh recitation' },
      { subjectId: 'sub-8', subjectName: 'Computer Science', maxMarks: 100, obtainedMarks: 100, grade: 'A+', remarks: 'Mastered Python programming' },
    ],
    totalMax: 700,
    totalObtained: 668,
    percentage: 95.4,
    overallGrade: 'A+',
    rank: 1,
    teacherRemarks: 'Amina demonstrates exemplary academic excellence and leadership in her class.',
    publishedDate: '2026-01-25'
  },
  {
    id: 'res-2',
    examId: 'exm-2',
    examTitle: 'Term 1 Final Comprehensive Exam',
    studentId: 'STU-2026-002',
    studentName: 'Khadar Abdi Warsame',
    classId: 'cls-10',
    className: 'Grade 10-A',
    subjectMarks: [
      { subjectId: 'sub-1', subjectName: 'Mathematics', maxMarks: 100, obtainedMarks: 88, grade: 'A', remarks: 'Very good calculations' },
      { subjectId: 'sub-2', subjectName: 'English Language', maxMarks: 100, obtainedMarks: 84, grade: 'B+', remarks: 'Good comprehension' },
      { subjectId: 'sub-3', subjectName: 'Somali Literature', maxMarks: 100, obtainedMarks: 89, grade: 'A', remarks: 'Active in debates' },
      { subjectId: 'sub-4', subjectName: 'Physics', maxMarks: 100, obtainedMarks: 86, grade: 'B+', remarks: 'Good practical tests' },
      { subjectId: 'sub-5', subjectName: 'Chemistry', maxMarks: 100, obtainedMarks: 82, grade: 'B', remarks: 'Needs more lab review' },
      { subjectId: 'sub-7', subjectName: 'Islamic Studies', maxMarks: 100, obtainedMarks: 93, grade: 'A', remarks: 'Great diligence' },
      { subjectId: 'sub-8', subjectName: 'Computer Science', maxMarks: 100, obtainedMarks: 91, grade: 'A', remarks: 'Strong algorithms' },
    ],
    totalMax: 700,
    totalObtained: 613,
    percentage: 87.5,
    overallGrade: 'A',
    rank: 4,
    teacherRemarks: 'Khadar is a hardworking and consistent student.',
    publishedDate: '2026-01-25'
  }
];

export const initialTimetableSlots: TimetableSlot[] = [
  // Grade 10-A Timetable
  { id: 'tt-1', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Monday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'sub-1', subjectName: 'Mathematics', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', room: 'Lab Hall 3' },
  { id: 'tt-2', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Monday', periodNumber: 2, startTime: '08:50', endTime: '09:35', subjectId: 'sub-4', subjectName: 'Physics', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', room: 'Science Lab 1' },
  { id: 'tt-3', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Monday', periodNumber: 3, startTime: '09:40', endTime: '10:25', subjectId: 'sub-2', subjectName: 'English Language', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', room: 'Lab Hall 3' },
  { id: 'tt-4', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Monday', periodNumber: 4, startTime: '10:45', endTime: '11:30', subjectId: 'sub-3', subjectName: 'Somali Literature', teacherId: 'tch-2', teacherName: 'Ms. Fatima Aden', room: 'Lab Hall 3' },
  { id: 'tt-5', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Monday', periodNumber: 5, startTime: '11:35', endTime: '12:20', subjectId: 'sub-8', subjectName: 'Computer Science', teacherId: 'tch-4', teacherName: 'Dr. Michael Chen', room: 'Computer Lab' },
  
  { id: 'tt-6', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Tuesday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'sub-7', subjectName: 'Islamic Studies', teacherId: 'tch-3', teacherName: 'Sheikh Mohamed Osman', room: 'Lab Hall 3' },
  { id: 'tt-7', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Tuesday', periodNumber: 2, startTime: '08:50', endTime: '09:35', subjectId: 'sub-5', subjectName: 'Chemistry', teacherId: 'tch-5', teacherName: 'Mrs. Halima Yusuf', room: 'Chemistry Lab' },
  { id: 'tt-8', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Tuesday', periodNumber: 3, startTime: '09:40', endTime: '10:25', subjectId: 'sub-1', subjectName: 'Mathematics', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', room: 'Lab Hall 3' },
  { id: 'tt-9', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Tuesday', periodNumber: 4, startTime: '10:45', endTime: '11:30', subjectId: 'sub-6', subjectName: 'Biology', teacherId: 'tch-5', teacherName: 'Mrs. Halima Yusuf', room: 'Biology Lab' },

  { id: 'tt-10', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Wednesday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'sub-4', subjectName: 'Physics', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', room: 'Science Lab 1' },
  { id: 'tt-11', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Wednesday', periodNumber: 2, startTime: '08:50', endTime: '09:35', subjectId: 'sub-8', subjectName: 'Computer Science', teacherId: 'tch-4', teacherName: 'Dr. Michael Chen', room: 'Computer Lab' },
  { id: 'tt-12', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Wednesday', periodNumber: 3, startTime: '09:40', endTime: '10:25', subjectId: 'sub-2', subjectName: 'English Language', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', room: 'Lab Hall 3' },

  { id: 'tt-13', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Thursday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'sub-3', subjectName: 'Somali Literature', teacherId: 'tch-2', teacherName: 'Ms. Fatima Aden', room: 'Lab Hall 3' },
  { id: 'tt-14', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Thursday', periodNumber: 2, startTime: '08:50', endTime: '09:35', subjectId: 'sub-7', subjectName: 'Islamic Studies', teacherId: 'tch-3', teacherName: 'Sheikh Mohamed Osman', room: 'Lab Hall 3' },
  { id: 'tt-15', classId: 'cls-10', className: 'Grade 10', section: 'A', dayOfWeek: 'Thursday', periodNumber: 3, startTime: '09:40', endTime: '10:25', subjectId: 'sub-1', subjectName: 'Mathematics', teacherId: 'tch-1', teacherName: 'Mr. Ahmed Jama', room: 'Lab Hall 3' },
];

export const initialHomework: Homework[] = [
  {
    id: 'hw-1',
    title: 'Electromagnetic Induction & Faraday\'s Law Problem Set',
    description: 'Solve problems 14 through 28 on page 142 of the Physics textbook. Include all unit conversions and force vector sketches.',
    subjectId: 'sub-4',
    subjectName: 'Physics',
    classId: 'cls-10',
    className: 'Grade 10-A',
    teacherId: 'tch-1',
    teacherName: 'Mr. Ahmed Jama',
    assignedDate: '2026-08-22',
    dueDate: '2026-08-26',
    maxPoints: 50,
    attachments: [
      { name: 'Physics_Induction_Guide.pdf', size: '1.4 MB', type: 'pdf' },
      { name: 'Practice_Diagrams.png', size: '640 KB', type: 'image' }
    ]
  },
  {
    id: 'hw-2',
    title: 'Somali Poetry Structure & Hadraawi Analysis',
    description: 'Qor qormo kooban oo ka hadlaysa miisaanka gabayga Soomaaliga iyo falanqaynta suugaanta Maxamed Ibraahim Warsame (Hadraawi).',
    subjectId: 'sub-3',
    subjectName: 'Somali Literature',
    classId: 'cls-10',
    className: 'Grade 10-A',
    teacherId: 'tch-2',
    teacherName: 'Ms. Fatima Aden',
    assignedDate: '2026-08-21',
    dueDate: '2026-08-27',
    maxPoints: 40,
    attachments: [
      { name: 'Diiwaanka_Suugaanta.pdf', size: '2.1 MB', type: 'pdf' }
    ]
  },
  {
    id: 'hw-3',
    title: 'Python Object-Oriented School Data System',
    description: 'Design a class hierarchy in Python for Student, Teacher, and Course with methods for GPA calculation and enrollment.',
    subjectId: 'sub-8',
    subjectName: 'Computer Science',
    classId: 'cls-10',
    className: 'Grade 10-A',
    teacherId: 'tch-4',
    teacherName: 'Dr. Michael Chen',
    assignedDate: '2026-08-20',
    dueDate: '2026-08-25',
    maxPoints: 100,
    attachments: [
      { name: 'Starter_Code_Template.py', size: '12 KB', type: 'code' }
    ]
  }
];

export const initialHomeworkSubmissions: HomeworkSubmission[] = [
  {
    id: 'sub-hw-1',
    homeworkId: 'hw-1',
    studentId: 'STU-2026-001',
    studentName: 'Amina Mohamed',
    submittedAt: '2026-08-23 14:30',
    content: 'Completed all 15 Faraday Law calculations with formulas and graph sketches attached.',
    status: 'graded',
    score: 50,
    feedback: 'Flawless calculations and very clear magnetic flux diagrams. Well done Amina!',
    attachmentName: 'Amina_Physics_HW_Faraday.pdf'
  },
  {
    id: 'sub-hw-3',
    homeworkId: 'hw-3',
    studentId: 'STU-2026-001',
    studentName: 'Amina Mohamed',
    submittedAt: '2026-08-22 18:45',
    content: 'Implemented OOP Student inheritance with docstrings, type annotations and automated test cases.',
    status: 'submitted',
    attachmentName: 'amina_school_oop.py'
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'anc-1',
    title: '2026 Science Fair & Innovation Exhibition Registration Open',
    content: 'All secondary and middle school students are invited to register their STEM projects. Categories include Robotics, Renewable Energy, and Biotechnology. Grand prizes will be awarded by our university partners.',
    category: 'event',
    targetAudience: 'all',
    publishedAt: '2026-08-22',
    authorName: 'Dr. Sarah Carter',
    authorRole: 'Principal',
    isPinned: true
  },
  {
    id: 'anc-2',
    title: 'Upcoming Midterm Examination Schedules (September 15 - 22)',
    content: 'The official midterm exam timetable for all grades 1-12 has been published in the portal. Please ensure all student clearance and preparation are completed in advance.',
    category: 'exam',
    targetAudience: 'all',
    publishedAt: '2026-08-20',
    authorName: 'Academic Directorate',
    authorRole: 'Exam Board',
    isPinned: true
  },
  {
    id: 'anc-3',
    title: 'National Holiday Closure Notice (September 2)',
    content: 'The school campus will remain closed on September 2nd in observance of the public holiday. Regular classes will resume on Wednesday as scheduled.',
    category: 'holiday',
    targetAudience: 'all',
    publishedAt: '2026-08-18',
    authorName: 'Administration Office',
    authorRole: 'Admin'
  }
];

export const initialSchoolEvents: SchoolEvent[] = [
  {
    id: 'evt-1',
    title: 'Annual Inter-School Athletic Championship',
    description: 'Track and field events, soccer finals, basketball tournaments, and relay races across campus sports grounds.',
    date: '2026-09-10',
    time: '08:30 AM - 04:30 PM',
    location: 'Main Olympic Sports Stadium',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=80',
    category: 'sports',
    rsvpCount: 248,
    isUserRsvp: true
  },
  {
    id: 'evt-2',
    title: 'Annual Science & AI Innovation Fair 2026',
    description: 'Students exhibit robotics, environmental conservation systems, and software solutions to visiting scientists and families.',
    date: '2026-09-28',
    time: '09:00 AM - 03:00 PM',
    location: 'Main Science Auditorium',
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=600&auto=format&fit=crop&q=80',
    category: 'academic',
    rsvpCount: 310,
    isUserRsvp: false
  },
  {
    id: 'evt-3',
    title: 'Term 2 Parent-Teacher Academic Conference',
    description: 'Individual 1-on-1 consultations between parents and subject teachers to review student progress reports and goals.',
    date: '2026-10-05',
    time: '10:00 AM - 05:00 PM',
    location: 'Conference Halls 1 & 2',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=600&auto=format&fit=crop&q=80',
    category: 'meeting',
    rsvpCount: 185,
    isUserRsvp: true
  }
];

export const initialFeeRecords: FeeRecord[] = [
  {
    id: 'fee-1',
    studentId: 'STU-2026-001',
    studentName: 'Amina Mohamed',
    classId: 'cls-10',
    className: 'Grade 10',
    feeType: 'Tuition Fee',
    totalAmount: 350,
    paidAmount: 350,
    remainingBalance: 0,
    dueDate: '2026-08-10',
    status: 'paid',
    term: 'Term 2 (2026)'
  },
  {
    id: 'fee-2',
    studentId: 'STU-2026-001',
    studentName: 'Amina Mohamed',
    classId: 'cls-10',
    className: 'Grade 10',
    feeType: 'Lab & Library',
    totalAmount: 60,
    paidAmount: 60,
    remainingBalance: 0,
    dueDate: '2026-08-15',
    status: 'paid',
    term: 'Term 2 (2026)'
  },
  {
    id: 'fee-3',
    studentId: 'STU-2026-004',
    studentName: 'Liban Hassan',
    classId: 'cls-6',
    className: 'Grade 6',
    feeType: 'Tuition Fee',
    totalAmount: 280,
    paidAmount: 140,
    remainingBalance: 140,
    dueDate: '2026-08-30',
    status: 'pending',
    term: 'Term 2 (2026)'
  },
  {
    id: 'fee-4',
    studentId: 'STU-2026-002',
    studentName: 'Khadar Abdi Warsame',
    classId: 'cls-10',
    className: 'Grade 10',
    feeType: 'Tuition Fee',
    totalAmount: 350,
    paidAmount: 0,
    remainingBalance: 350,
    dueDate: '2026-08-01',
    status: 'overdue',
    term: 'Term 2 (2026)'
  }
];

export const initialPaymentTransactions: PaymentTransaction[] = [
  {
    id: 'txn-1',
    receiptNumber: 'RCP-2026-0891',
    feeRecordId: 'fee-1',
    studentId: 'STU-2026-001',
    studentName: 'Amina Mohamed',
    amount: 350,
    paymentMethod: 'EVC Plus',
    transactionReference: 'EVC-772910384',
    date: '2026-08-08 11:20',
    receivedBy: 'Finance Office - Mr. Ghedi',
    status: 'completed'
  },
  {
    id: 'txn-2',
    receiptNumber: 'RCP-2026-0892',
    feeRecordId: 'fee-2',
    studentId: 'STU-2026-001',
    studentName: 'Amina Mohamed',
    amount: 60,
    paymentMethod: 'Zaad Service',
    transactionReference: 'ZAD-490218843',
    date: '2026-08-12 09:45',
    receivedBy: 'Finance Office - Mr. Ghedi',
    status: 'completed'
  },
  {
    id: 'txn-3',
    receiptNumber: 'RCP-2026-0893',
    feeRecordId: 'fee-3',
    studentId: 'STU-2026-004',
    studentName: 'Liban Hassan',
    amount: 140,
    paymentMethod: 'Sahal',
    transactionReference: 'SHL-991048271',
    date: '2026-08-15 15:10',
    receivedBy: 'Finance Office - Mr. Ghedi',
    status: 'completed'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Midterm Timetable Released',
    message: 'The official schedule for Grade 10 Midterm exams is now available.',
    type: 'exam',
    read: false,
    timestamp: '10 mins ago',
    linkTab: 'exams'
  },
  {
    id: 'notif-2',
    title: 'Physics Homework Graded',
    message: 'Mr. Ahmed Jama graded your Faraday\'s Law submission (Score: 50/50).',
    type: 'homework',
    read: false,
    timestamp: '2 hours ago',
    linkTab: 'homework'
  },
  {
    id: 'notif-3',
    title: 'Tuition Payment Confirmed',
    message: 'Receipt #RCP-2026-0891 for $350 via EVC Plus has been issued.',
    type: 'fee',
    read: true,
    timestamp: 'Yesterday',
    linkTab: 'fees'
  },
  {
    id: 'notif-4',
    title: 'Sports Day Registration',
    message: 'You are registered for the Annual Inter-School Athletic Championship.',
    type: 'event',
    read: true,
    timestamp: '3 days ago',
    linkTab: 'events'
  }
];
