import React, { useState, useEffect } from 'react';
import { 
  INITIAL_BATCHES, 
  INITIAL_STUDENTS, 
  INITIAL_FEES_HISTORY, 
  INITIAL_COMMUNICATION_LOGS, 
  INITIAL_ACTIVITIES 
} from './data/mockData';
import { Student, Batch, FeeRecord, CommunicationLog, ActivityItem } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import StudentsView from './components/StudentsView';
import AddStudentView from './components/AddStudentView';
import StudentDetailsView from './components/StudentDetailsView';
import FeesView from './components/FeesView';
import AttendanceView from './components/AttendanceView';
import SettingsView from './components/SettingsView';

// Lucide icon imports for mobile bottom nav
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  Settings as SettingsIcon 
} from 'lucide-react';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Global Context State (init from localStorage or fall back to mock seed data)
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('pathshala_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [batches, setBatches] = useState<Batch[]>(() => {
    const saved = localStorage.getItem('pathshala_batches');
    return saved ? JSON.parse(saved) : INITIAL_BATCHES;
  });

  const [feeHistory, setFeeHistory] = useState<FeeRecord[]>(() => {
    const saved = localStorage.getItem('pathshala_fees');
    return saved ? JSON.parse(saved) : INITIAL_FEES_HISTORY;
  });

  const [communicationLogs, setCommunicationLogs] = useState<CommunicationLog[]>(() => {
    const saved = localStorage.getItem('pathshala_logs');
    return saved ? JSON.parse(saved) : INITIAL_COMMUNICATION_LOGS;
  });

  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    const saved = localStorage.getItem('pathshala_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  // Drill Down Contexts
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);

  // Theme preference
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('pathshala_dark_mode') === 'true';
  });

  // Global Search integration (desktop topbar)
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persist State to Local Storage on Change
  useEffect(() => {
    localStorage.setItem('pathshala_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('pathshala_batches', JSON.stringify(batches));
  }, [batches]);

  useEffect(() => {
    localStorage.setItem('pathshala_fees', JSON.stringify(feeHistory));
  }, [feeHistory]);

  useEffect(() => {
    localStorage.setItem('pathshala_logs', JSON.stringify(communicationLogs));
  }, [communicationLogs]);

  useEffect(() => {
    localStorage.setItem('pathshala_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('pathshala_dark_mode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Toast / Alert helpers
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // --- Handlers & Callback Triggers ---

  // Handler: Add Student
  const handleAddStudent = (studentData: Omit<Student, 'id' | 'rollNo' | 'feeStatus'>) => {
    const newId = `s${Date.now()}`;
    // Roll number generation, e.g. 10A-48
    const batchPrefix = studentData.batchId === 'b1' ? '10M' : studentData.batchId === 'b2' ? '12P' : studentData.batchId === 'b3' ? '09S' : '11C';
    const rollNo = `${batchPrefix}-${Math.floor(10 + Math.random() * 90)}`;

    const newStudent: Student = {
      ...studentData,
      id: newId,
      rollNo,
      feeStatus: 'Due' // Initialized as pending
    };

    setStudents(prev => [newStudent, ...prev]);

    // Create activity item
    const newActivity: ActivityItem = {
      id: `a_${Date.now()}`,
      type: 'student_added',
      title: 'New Student Registered',
      description: `${studentData.name} enrolled in ${batches.find(b => b.id === studentData.batchId)?.name || 'Batch'}`,
      time: 'Just now',
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev]);
    triggerToast(`Registered ${studentData.name} successfully with Roll No ${rollNo}!`);
  };

  // Handler: Remove Student
  const handleDeleteStudent = (id: string) => {
    const student = students.find(s => s.id === id);
    if (!student) return;

    setStudents(prev => prev.filter(s => s.id !== id));
    
    // Add activity
    const newActivity: ActivityItem = {
      id: `a_${Date.now()}`,
      type: 'student_added',
      title: 'Student Removed',
      description: `${student.name} profile was removed from database.`,
      time: 'Just now',
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev]);
    triggerToast(`Removed profile for ${student.name}.`);
  };

  // Handler: Record Tuition Payment
  const handleRecordPayment = (studentId: string, amount: number) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    // Update student payment status to Paid
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        // Increment due date by 1 month
        const currentDate = new Date();
        currentDate.setMonth(currentDate.getMonth() + 1);
        const formattedNextDate = currentDate.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        });

        return {
          ...s,
          feeStatus: 'Paid',
          nextDueDate: formattedNextDate
        };
      }
      return s;
    }));

    // Append invoice transaction record
    const batchName = batches.find(b => b.id === student.batchId)?.name || 'Class Batch';
    const newRecord: FeeRecord = {
      id: `f_${Date.now()}`,
      studentId,
      studentName: student.name,
      batchName,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      amount,
      status: 'Paid'
    };
    setFeeHistory(prev => [newRecord, ...prev]);

    // Append activity item
    const newActivity: ActivityItem = {
      id: `a_${Date.now()}`,
      type: 'payment_received',
      title: 'Fee Payment Received',
      description: `₹${amount.toLocaleString('en-IN')} cash/UPI recorded from ${student.name}`,
      time: 'Just now',
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev]);
    triggerToast(`Recorded payment of ₹${amount} for ${student.name}!`);
  };

  // Handler: Send Payment Reminder SMS
  const handleSendReminder = (studentName: string) => {
    // Append notice activity
    const newActivity: ActivityItem = {
      id: `a_${Date.now()}`,
      type: 'notice_sent',
      title: 'Fee Reminder Dispatched',
      description: `Payment warning SMS automated to ${studentName}'s guardian.`,
      time: 'Just now',
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev]);
    triggerToast(`SMS fee alert successfully delivered to ${studentName}'s parent.`);
  };

  // Handler: Bulk dispatch alerts
  const handleSendAllReminders = () => {
    const pendingCount = students.filter(s => s.feeStatus === 'Due' || s.feeStatus === 'Overdue').length;
    if (pendingCount === 0) {
      triggerToast('All students are up to date! No reminders needed.');
      return;
    }

    const newActivity: ActivityItem = {
      id: `a_${Date.now()}`,
      type: 'notice_sent',
      title: 'Bulk Notices Sent',
      description: `Dispatched SMS alerts to ${pendingCount} parent billing contacts.`,
      time: 'Just now',
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev]);
    triggerToast(`Successfully broadcasted billing reminders to ${pendingCount} guardians!`);
  };

  // Handler: Add note to logs
  const handleAddLog = (studentId: string, message: string) => {
    const newLog: CommunicationLog = {
      id: `l_${Date.now()}`,
      studentId,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      sender: 'System Admin',
      message
    };
    setCommunicationLogs(prev => [newLog, ...prev]);
    triggerToast('Added contact log timeline update.');
  };

  // Handler: Save Attendance Lists
  const handleSubmitAttendance = (batchId: string, attendanceMap: Record<string, 'Present' | 'Absent'>) => {
    const batchName = batches.find(b => b.id === batchId)?.name || 'Class Batch';
    const totalCount = Object.keys(attendanceMap).length;
    const presentCount = Object.values(attendanceMap).filter(v => v === 'Present').length;
    
    // Add activity
    const newActivity: ActivityItem = {
      id: `a_${Date.now()}`,
      type: 'attendance_marked',
      title: 'Attendance marked',
      description: `Marked ${presentCount}/${totalCount} students present in ${batchName}`,
      time: 'Just now',
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev]);
    
    triggerToast(`Daily attendance saved! ${presentCount} present, ${totalCount - presentCount} absent.`);
    
    // Auto-return to dashboard
    setCurrentView('dashboard');
  };

  // --- View Router ---
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView 
            students={students}
            batches={batches}
            feeHistory={feeHistory}
            activities={activities}
            setCurrentView={setCurrentView}
            setSelectedStudentId={setSelectedStudentId}
            setSelectedBatchId={setSelectedBatchId}
            onSendReminder={handleSendReminder}
            onSendAllReminders={handleSendAllReminders}
          />
        );
      case 'students':
        return (
          <StudentsView 
            students={students}
            batches={batches}
            setCurrentView={setCurrentView}
            setSelectedStudentId={setSelectedStudentId}
            onDeleteStudent={handleDeleteStudent}
          />
        );
      case 'add_student':
        return (
          <AddStudentView 
            batches={batches}
            setCurrentView={setCurrentView}
            onAddStudent={handleAddStudent}
          />
        );
      case 'student_details':
        return (
          <StudentDetailsView 
            studentId={selectedStudentId || ''}
            students={students}
            batches={batches}
            feeHistory={feeHistory}
            communicationLogs={communicationLogs}
            setCurrentView={setCurrentView}
            onAddLog={handleAddLog}
            onRecordPayment={handleRecordPayment}
            onDeleteStudent={handleDeleteStudent}
          />
        );
      case 'fees':
        return (
          <FeesView 
            students={students}
            batches={batches}
            feeHistory={feeHistory}
            onRecordPayment={handleRecordPayment}
            onSendReminder={handleSendReminder}
          />
        );
      case 'attendance':
        return (
          <AttendanceView 
            students={students}
            batches={batches}
            selectedBatchId={selectedBatchId}
            setSelectedBatchId={setSelectedBatchId}
            onSubmitAttendance={handleSubmitAttendance}
          />
        );
      case 'settings':
        return (
          <SettingsView 
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
          />
        );
      default:
        return (
          <DashboardView 
            students={students}
            batches={batches}
            feeHistory={feeHistory}
            activities={activities}
            setCurrentView={setCurrentView}
            setSelectedStudentId={setSelectedStudentId}
            setSelectedBatchId={setSelectedBatchId}
            onSendReminder={handleSendReminder}
            onSendAllReminders={handleSendAllReminders}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-art-bg text-art-text">
      
      {/* Toast Alert System overlay */}
      {toastMessage && (
        <div 
          id="toast-notification"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-art-card text-white px-5 py-3 rounded-lg shadow-xl font-mono text-xs flex items-center gap-2 border border-art-border border-l-2 border-l-art-accent select-none"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-art-accent animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Responsive Navigation Sidebar Drawer */}
      <Sidebar 
        currentView={currentView}
        setCurrentView={setCurrentView}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Orchestrator Content Area */}
      <div 
        id="app-main-viewport"
        className="flex flex-col min-h-screen md:pl-[240px]"
      >
        <Header 
          currentView={currentView}
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          setCurrentView={setCurrentView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Display Screens with responsive paddings */}
        <main 
          id="content-main-panel"
          className="flex-grow pt-20 px-4 md:px-8 pb-24 md:pb-8 transition-colors"
        >
          {renderCurrentView()}
        </main>

        {/* Interactive Bottom Tab Bar for Mobile Screens (hides on Desktop) */}
        <nav 
          id="mobile-bottom-navbar"
          className="md:hidden fixed bottom-0 left-0 right-0 bg-art-card border-t border-art-border h-16 flex justify-around items-center z-40 px-2 shadow-lg"
        >
          {/* Tab 1: Home (Dashboard) */}
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex flex-col items-center gap-1 cursor-pointer w-16 ${
              currentView === 'dashboard' ? 'text-art-accent' : 'text-white/40'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Home</span>
          </button>

          {/* Tab 2: Students */}
          <button
            onClick={() => setCurrentView('students')}
            className={`flex flex-col items-center gap-1 cursor-pointer w-16 ${
              currentView === 'students' || currentView === 'add_student' || currentView === 'student_details' ? 'text-art-accent' : 'text-white/40'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Students</span>
          </button>

          {/* Tab 3: Fees */}
          <button
            onClick={() => setCurrentView('fees')}
            className={`flex flex-col items-center gap-1 cursor-pointer w-16 ${
              currentView === 'fees' ? 'text-art-accent' : 'text-white/40'
            }`}
          >
            <Receipt className="w-5 h-5" />
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Fees</span>
          </button>

          {/* Tab 4: More (Settings) */}
          <button
            onClick={() => setCurrentView('settings')}
            className={`flex flex-col items-center gap-1 cursor-pointer w-16 ${
              currentView === 'settings' ? 'text-art-accent' : 'text-white/40'
            }`}
          >
            <SettingsIcon className="w-5 h-5" />
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider">Settings</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
