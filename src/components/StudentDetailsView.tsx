import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  Download, 
  MessageSquare, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Plus, 
  Send,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { Student, Batch, FeeRecord, CommunicationLog } from '../types';

interface StudentDetailsViewProps {
  studentId: string;
  students: Student[];
  batches: Batch[];
  feeHistory: FeeRecord[];
  communicationLogs: CommunicationLog[];
  setCurrentView: (view: string) => void;
  onAddLog: (studentId: string, message: string) => void;
  onRecordPayment: (studentId: string, amount: number) => void;
  onDeleteStudent: (studentId: string) => void;
}

export default function StudentDetailsView({
  studentId,
  students,
  batches,
  feeHistory,
  communicationLogs,
  setCurrentView,
  onAddLog,
  onRecordPayment,
  onDeleteStudent
}: StudentDetailsViewProps) {
  
  const [newNote, setNewNote] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');

  // Find current student
  const student = students.find(s => s.id === studentId);
  if (!student) {
    return (
      <div className="p-8 text-center bg-art-card border border-art-border rounded-xl max-w-lg mx-auto select-none shadow-2xl text-white">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-3 animate-pulse" />
        <h3 className="font-bold text-lg text-white font-mono uppercase tracking-wide">Student Not Found</h3>
        <p className="text-sm text-white/40 mt-1 italic">The student profile does not exist or was deleted.</p>
        <button 
          onClick={() => setCurrentView('students')}
          className="mt-4 px-5 py-2.5 bg-art-accent hover:bg-art-accent-hover text-black text-xs font-bold font-mono uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
        >
          Back to Students
        </button>
      </div>
    );
  }

  const batch = batches.find(b => b.id === student.batchId);

  // Filter logs & payments for this student
  const logs = communicationLogs.filter(l => l.studentId === student.id);
  const studentPayments = feeHistory.filter(f => f.studentId === student.id);

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    onAddLog(student.id, newNote.trim());
    setNewNote('');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(paymentAmount);
    if (isNaN(amount) || amount <= 0) return;
    onRecordPayment(student.id, amount);
    setPaymentAmount('');
    setShowPaymentModal(false);
  };

  const handleQuickSms = () => {
    alert(`SMS trigger dispatched to parent Rajesh/Suresh: "Hello, Pathshala reminding you that Aarav's class notes and syllabus are active."`);
  };

  // Mock static attendance records for month grid
  const attendanceDays = [
    { day: 1, status: 'Present' }, { day: 2, status: 'Present' }, { day: 3, status: 'Present' },
    { day: 4, status: 'Present' }, { day: 5, status: 'Absent' }, { day: 6, status: 'Present' },
    { day: 7, status: 'Present' }, { day: 8, status: 'Present' }, { day: 9, status: 'Present' },
    { day: 10, status: 'Present' }, { day: 11, status: 'Present' }, { day: 12, status: 'Present' },
    { day: 13, status: 'Present' }, { day: 14, status: 'Present' }, { day: 15, status: 'Present' },
    { day: 16, status: 'Absent' }, { day: 17, status: 'Present' }, { day: 18, status: 'Present' },
    { day: 19, status: 'Present' }, { day: 20, status: 'Present' }, { day: 21, status: 'Present' },
    { day: 22, status: 'Present' }, { day: 23, status: 'Present' }, { day: 24, status: 'Present' },
  ];

  const presentCount = attendanceDays.filter(d => d.status === 'Present').length;
  const attendancePercentage = Math.round((presentCount / attendanceDays.length) * 100);

  return (
    <div id="student-details-container" className="space-y-6 text-art-text">
      
      {/* Back link & Actions bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-art-border pb-4">
        <button 
          onClick={() => setCurrentView('students')}
          className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-white/40 hover:text-white cursor-pointer select-none"
        >
          <ArrowLeft className="w-4 h-4 text-art-accent" />
          <span>Back to Students List</span>
        </button>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={handleQuickSms}
            className="flex-1 sm:flex-none justify-center border border-white/10 text-white/80 hover:border-art-accent/40 bg-white/2 hover:text-white text-xs font-mono uppercase font-semibold py-2 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-art-accent" />
            <span>Message Parent</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm(`Are you sure you want to completely delete ${student.name}'s profile?`)) {
                onDeleteStudent(student.id);
                setCurrentView('students');
              }
            }}
            className="flex-1 sm:flex-none justify-center bg-red-950/20 border border-red-900/30 hover:bg-red-950/40 text-red-400 text-xs font-mono uppercase font-semibold py-2 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-500" />
            <span>Remove Student</span>
          </button>
        </div>
      </div>

      {/* Profile Header Card */}
      <section id="student-profile-header" className="bg-art-card rounded-xl border border-art-border p-6 flex flex-col md:flex-row gap-6 items-start md:items-center relative select-none shadow-lg text-white">
        {/* Profile Avatar Initials */}
        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 text-art-accent flex items-center justify-center font-bold text-2xl shadow-md shrink-0">
          {student.name.split(' ').map(n => n[0]).join('')}
        </div>

        {/* Profile Details */}
        <div className="flex-grow space-y-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-bold text-2xl text-white font-mono uppercase tracking-tight">{student.name}</h2>
            
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider ${
              student.feeStatus === 'Paid' 
                ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/40' 
                : student.feeStatus === 'Due'
                ? 'bg-amber-950/50 text-amber-400 border border-amber-900/40'
                : 'bg-red-950/50 text-red-400 border border-red-900/40'
            }`}>
              {student.feeStatus}
            </span>
          </div>

          <p className="text-sm font-semibold text-white/40">
            Batch: <span className="text-white/80 font-mono uppercase text-xs">{batch ? batch.name : 'Unassigned'}</span> | Roll No: <span className="text-white/80 font-mono text-xs">{student.rollNo}</span>
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-2 text-xs text-white/40">
            <div className="flex items-center gap-1.5 font-mono">
              <Phone className="w-3.5 h-3.5 text-white/20" />
              <span>{student.phone}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono">
              <Mail className="w-3.5 h-3.5 text-white/20" />
              <span>{student.email}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-white/20" />
              <span>Joined: {student.joiningDate}</span>
            </div>
          </div>
        </div>

        {/* Highlight Stats Block */}
        <div className="md:border-l md:border-art-border md:pl-6 pt-4 md:pt-0 shrink-0 w-full md:w-auto flex flex-row md:flex-col justify-between md:justify-start gap-4">
          <div>
            <span className="text-[10px] font-semibold text-white/40 uppercase font-mono tracking-wider">Monthly Fee</span>
            <p className="text-lg font-bold font-mono text-white">₹{student.monthlyFee.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <span className="text-[10px] font-semibold text-white/40 uppercase font-mono tracking-wider">Next Due Date</span>
            <p className="text-xs font-semibold text-white/80 font-mono">{student.nextDueDate}</p>
          </div>
        </div>
      </section>

      {/* Profile Bento Grid details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col (Col 1): Fee Payment Ledger */}
        <section className="bg-art-card rounded-xl border border-art-border p-5 flex flex-col shadow-lg select-none text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm">Payment Ledger</h3>
            <button
              onClick={() => {
                setPaymentAmount(student.monthlyFee.toString());
                setShowPaymentModal(true);
              }}
              className="px-2.5 py-1.5 border border-art-accent/20 hover:border-art-accent hover:bg-art-accent hover:text-black text-art-accent text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer font-mono"
            >
              <Plus className="w-3 h-3" />
              <span>Record Fee</span>
            </button>
          </div>

          <div className="space-y-3 flex-grow overflow-y-auto max-h-[280px] pr-1">
            {studentPayments.map((payment) => (
              <div 
                key={payment.id}
                className="p-3 border border-white/5 bg-white/2 rounded-lg flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div>
                  <p className="text-[10px] text-white/40 font-mono">{payment.date}</p>
                  <p className="text-sm font-bold text-white font-mono mt-0.5">₹{payment.amount.toLocaleString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] bg-emerald-950/50 text-emerald-400 border border-emerald-900/40 font-bold font-mono uppercase tracking-wider px-1.5 py-0.5 rounded">
                    {payment.status}
                  </span>
                  <button 
                    onClick={() => alert('PDF receipt compilation started in background. Download will begin shortly.')}
                    className="p-1 text-white/40 hover:text-art-accent transition-colors cursor-pointer" 
                    title="Download Receipt PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {studentPayments.length === 0 && (
              <div className="text-center py-12 text-white/30 text-sm font-mono">
                No transaction records available.
              </div>
            )}
          </div>
        </section>

        {/* Center Col (Col 2): Attendance Calendar */}
        <section className="bg-art-card rounded-xl border border-art-border p-5 flex flex-col shadow-lg select-none text-white">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm">Attendance</h3>
            <div className="text-right">
              <span className="text-lg font-bold text-white font-mono">{attendancePercentage}%</span>
              <p className="text-[9px] text-white/40 font-semibold leading-none uppercase tracking-wider">Monthly rate</p>
            </div>
          </div>

          {/* Simple progress bar */}
          <div className="w-full h-1.5 bg-white/5 rounded-full mb-5 overflow-hidden border border-white/5">
            <div 
              className="h-full bg-art-accent rounded-full transition-all" 
              style={{ width: `${attendancePercentage}%` }} 
            />
          </div>

          <div className="flex justify-between items-center text-[10px] text-white/40 font-bold px-1 mb-2 uppercase tracking-wide font-mono">
            <span>October Attendance Calendar</span>
          </div>

          {/* Monthly grid mockup */}
          <div className="grid grid-cols-7 gap-1.5 mb-4 font-mono text-xs">
            {/* Days placeholder label */}
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, idx) => (
              <span key={idx} className="text-center text-[9px] font-bold text-white/30 mb-1">{d}</span>
            ))}
            {/* Empty starts for month */}
            <span /> <span />
            {/* Days */}
            {attendanceDays.map((day) => (
              <div 
                key={day.day}
                className={`aspect-square rounded flex items-center justify-center text-[10px] font-bold ${
                  day.status === 'Present' 
                    ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30' 
                    : 'bg-red-950/40 text-red-400 border border-red-900/30'
                }`}
                title={`Day ${day.day}: ${day.status}`}
              >
                {day.day}
              </div>
            ))}
          </div>

          <div className="mt-auto flex justify-between text-xs font-semibold text-white/50 border-t border-art-border pt-3">
            <div className="flex items-center gap-1 font-mono">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>{presentCount} Present</span>
            </div>
            <div className="flex items-center gap-1 font-mono">
              <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span>{attendanceDays.length - presentCount} Absent</span>
            </div>
          </div>
        </section>

        {/* Right Col (Col 3): Communication Timeline */}
        <section className="bg-art-card rounded-xl border border-art-border p-5 flex flex-col shadow-lg select-none text-white">
          <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm mb-4">Parent Communication History</h3>

          {/* Chronological Timeline */}
          <div className="space-y-4 flex-grow overflow-y-auto max-h-[190px] pl-2 border-l border-art-border ml-1.5 pr-1 py-1">
            {logs.map((log) => (
              <div key={log.id} className="relative pl-4">
                {/* timeline bullet */}
                <div className="absolute -left-[19.5px] top-1 w-2.5 h-2.5 rounded-full bg-art-accent border-2 border-art-card" />
                <div className="flex flex-col gap-0.5">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] font-bold text-white/30 font-mono">{log.date}</span>
                    <span className="text-[9px] font-bold text-art-accent uppercase font-mono tracking-wider">{log.sender}</span>
                  </div>
                  <p className="text-xs text-white/70 leading-normal font-light mt-0.5">{log.message}</p>
                </div>
              </div>
            ))}
            {logs.length === 0 && (
              <div className="text-center py-10 text-white/30 text-xs font-mono">
                No logs. Write a note to save history.
              </div>
            )}
          </div>

          {/* Add Note Form */}
          <form onSubmit={handleAddNoteSubmit} className="mt-4 pt-3 border-t border-art-border flex flex-col gap-2">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Write an update, e.g. 'Dispatched syllabus SMS summary.'"
              rows={2}
              className="w-full p-2.5 text-xs rounded-lg bg-white/2 border border-white/10 focus:border-art-accent focus:ring-1 focus:ring-art-accent outline-none text-white placeholder-white/20 font-mono resize-none"
            />
            <button
              type="submit"
              className="self-end px-3 py-1.5 bg-art-accent hover:bg-art-accent-hover text-black text-[10px] font-bold font-mono uppercase tracking-wider rounded-lg transition-all shadow-md cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-black" />
              <span>Save Note</span>
            </button>
          </form>
        </section>
      </div>

      {/* Record Payment Modal Backdrop */}
      {showPaymentModal && (
        <>
          <div 
            id="payment-modal-backdrop"
            onClick={() => setShowPaymentModal(false)}
            className="fixed inset-0 bg-black/70 z-40 transition-opacity" 
          />
          <div 
            id="payment-modal"
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] bg-art-card border border-art-border rounded-xl shadow-2xl z-50 overflow-hidden text-white"
          >
            <div className="p-4 border-b border-art-border bg-white/2">
              <h3 className="font-bold text-white font-mono uppercase tracking-wide text-sm">Record Payment</h3>
              <p className="text-xs text-white/40 italic">Record a tuition cash/UPI fee transaction.</p>
            </div>
            <form onSubmit={handlePaymentSubmit} className="p-4 space-y-4 select-none">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-white/40 uppercase font-mono tracking-wider">Student Name</label>
                <input 
                  type="text" 
                  value={student.name} 
                  disabled 
                  className="h-10 px-3 rounded-lg border border-white/10 bg-white/5 text-sm text-white/40 outline-none w-full font-mono"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-white/40 uppercase font-mono tracking-wider" htmlFor="paymentAmount">
                  Amount Received (₹)
                </label>
                <input 
                  id="paymentAmount"
                  type="number" 
                  value={paymentAmount} 
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder="2500" 
                  className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none w-full text-white bg-white/2 font-mono"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-art-border">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="h-9 px-4 rounded-lg border border-white/10 text-xs font-bold text-white/70 hover:text-white font-mono uppercase tracking-wider hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 rounded-lg bg-art-accent hover:bg-art-accent-hover text-xs font-bold text-black font-mono uppercase tracking-wider transition-colors cursor-pointer shadow-md"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
