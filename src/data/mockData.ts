import { Student, Batch, FeeRecord, CommunicationLog, ActivityItem } from '../types';

export const INITIAL_BATCHES: Batch[] = [
  {
    id: 'b1',
    name: 'Class 10 - Mathematics',
    subject: 'Mathematics',
    timing: '04:00 PM',
    teacher: 'Prof. Sharma',
    studentCount: 24,
  },
  {
    id: 'b2',
    name: 'Class 12 - Physics',
    subject: 'Physics',
    timing: '05:30 PM',
    teacher: 'Prof. Verma',
    studentCount: 18,
  },
  {
    id: 'b3',
    name: 'Class 9 - Science',
    subject: 'Science',
    timing: '07:00 PM',
    teacher: 'Prof. Singh',
    studentCount: 30,
  },
  {
    id: 'b4',
    name: 'Class 11 - Chemistry',
    subject: 'Chemistry',
    timing: '02:30 PM',
    teacher: 'Prof. Gupta',
    studentCount: 15,
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Aarav Sharma',
    parentName: 'Rajesh Sharma',
    phone: '+91 98765 43210',
    email: 'aarav.sharma@example.com',
    batchId: 'b1',
    rollNo: '10A-42',
    feeStatus: 'Paid',
    monthlyFee: 2500,
    feeDueDay: 15,
    joiningDate: '2023-01-10',
    nextDueDate: '2023-11-15'
  },
  {
    id: 's2',
    name: 'Isha Patel',
    parentName: 'Suresh Patel',
    phone: '+91 91234 56789',
    email: 'isha.patel@example.com',
    batchId: 'b2',
    rollNo: '12B-15',
    feeStatus: 'Due',
    monthlyFee: 3000,
    feeDueDay: 15,
    joiningDate: '2023-02-15',
    nextDueDate: '2023-10-15'
  },
  {
    id: 's3',
    name: 'Rohan Gupta',
    parentName: 'Amit Gupta',
    phone: '+91 99887 76655',
    email: 'rohan.gupta@example.com',
    batchId: 'b3',
    rollNo: '09C-08',
    feeStatus: 'Overdue',
    monthlyFee: 1800,
    feeDueDay: 5,
    joiningDate: '2023-03-05',
    nextDueDate: '2023-10-05'
  },
  {
    id: 's4',
    name: 'Sneha Kumar',
    parentName: 'Vinod Kumar',
    phone: '+91 65432 10987',
    email: 'sneha.kumar@example.com',
    batchId: 'b2',
    rollNo: '11S-22',
    feeStatus: 'Paid',
    monthlyFee: 2200,
    feeDueDay: 18,
    joiningDate: '2023-04-18',
    nextDueDate: '2023-11-18'
  },
  {
    id: 's5',
    name: 'Diya Patel',
    parentName: 'Ramesh Patel',
    phone: '+91 91234 56789',
    email: 'diya.patel@example.com',
    batchId: 'b2',
    rollNo: '12P-02',
    feeStatus: 'Due',
    monthlyFee: 2000,
    feeDueDay: 1,
    joiningDate: '2023-02-01',
    nextDueDate: '2023-11-01'
  },
  {
    id: 's6',
    name: 'Ananya Gupta',
    parentName: 'Sanjay Gupta',
    phone: '+91 90011 22334',
    email: 'ananya.gupta@example.com',
    batchId: 'b3',
    rollNo: '09S-11',
    feeStatus: 'Paid',
    monthlyFee: 1200,
    feeDueDay: 20,
    joiningDate: '2023-05-20',
    nextDueDate: '2023-11-20'
  },
  {
    id: 's7',
    name: 'Kabir Desai',
    parentName: 'Anil Desai',
    phone: '+91 97766 55443',
    email: 'kabir.desai@example.com',
    batchId: 'b1',
    rollNo: '10M-12',
    feeStatus: 'Paid',
    monthlyFee: 1500,
    feeDueDay: 15,
    joiningDate: '2023-01-15',
    nextDueDate: '2023-11-15'
  }
];

export const INITIAL_FEES_HISTORY: FeeRecord[] = [
  {
    id: 'f1',
    studentId: 's1',
    studentName: 'Aarav Sharma',
    batchName: 'Class 10 - Mathematics',
    date: '15 Sep, 2023',
    amount: 2500,
    status: 'Paid',
  },
  {
    id: 'f2',
    studentId: 's1',
    studentName: 'Aarav Sharma',
    batchName: 'Class 10 - Mathematics',
    date: '15 Aug, 2023',
    amount: 2500,
    status: 'Paid',
  },
  {
    id: 'f3',
    studentId: 's4',
    studentName: 'Sneha Kumar',
    batchName: 'Class 12 - Physics',
    date: '18 Sep, 2023',
    amount: 2200,
    status: 'Paid',
  },
  {
    id: 'f4',
    studentId: 's6',
    studentName: 'Ananya Gupta',
    batchName: 'Class 9 - Science',
    date: '20 Sep, 2023',
    amount: 1200,
    status: 'Paid',
  }
];

export const INITIAL_COMMUNICATION_LOGS: CommunicationLog[] = [
  {
    id: 'l1',
    studentId: 's1',
    date: '20 Sep, 2023',
    sender: 'System Admin',
    message: 'Followed up with father regarding monthly test performance. Mentioned need for extra focus on physics formulas.'
  },
  {
    id: 'l2',
    studentId: 's1',
    date: '02 Sep, 2023',
    sender: 'System Admin',
    message: 'Automated SMS sent: Fee reminder for September.'
  },
  {
    id: 'l3',
    studentId: 's2',
    date: '16 Sep, 2023',
    sender: 'System Admin',
    message: 'Discussed physics laboratory files with parent. Parent requested home revision assignment schedule.'
  }
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'a1',
    type: 'payment_received',
    title: 'Fee received',
    description: 'Fee received from Rahul Verma (₹1,500)',
    time: '10 mins ago',
    timestamp: new Date(Date.now() - 10 * 60 * 1000)
  },
  {
    id: 'a2',
    type: 'student_added',
    title: 'New student added',
    description: 'Sneha Sharma added to Class 12 Batch',
    time: '2 hours ago',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: 'a3',
    type: 'attendance_marked',
    title: 'Attendance marked',
    description: 'Attendance marked for Class 10 Batch',
    time: 'Yesterday at 5:00 PM',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
  },
  {
    id: 'a4',
    type: 'notice_sent',
    title: 'Notice sent',
    description: 'Notice sent regarding upcoming unit tests',
    time: 'Yesterday at 10:00 AM',
    timestamp: new Date(Date.now() - 31 * 60 * 60 * 1000)
  }
];
