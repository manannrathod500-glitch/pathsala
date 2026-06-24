export interface Student {
  id: string;
  name: string;
  parentName: string;
  phone: string;
  email: string;
  batchId: string;
  rollNo: string;
  feeStatus: 'Paid' | 'Due' | 'Overdue';
  monthlyFee: number;
  feeDueDay: number;
  joiningDate: string;
  nextDueDate: string;
}

export interface Batch {
  id: string;
  name: string;
  subject: string;
  timing: string;
  teacher: string;
  studentCount: number;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  batchName: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Due' | 'Overdue';
}

export interface CommunicationLog {
  id: string;
  studentId: string;
  date: string;
  sender: string;
  message: string;
}

export interface AttendanceRecord {
  date: string; // YYYY-MM-DD
  studentId: string;
  status: 'Present' | 'Absent';
}

export interface ActivityItem {
  id: string;
  type: 'student_added' | 'payment_received' | 'attendance_marked' | 'notice_sent';
  title: string;
  description: string;
  time: string;
  timestamp: Date;
}
