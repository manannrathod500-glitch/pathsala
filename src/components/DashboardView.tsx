import React from 'react';
import { 
  Users, 
  IndianRupee, 
  AlertTriangle, 
  CalendarDays, 
  UserPlus, 
  Receipt, 
  BarChart, 
  BellRing,
  ChevronRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import { Student, Batch, FeeRecord, ActivityItem } from '../types';

interface DashboardViewProps {
  students: Student[];
  batches: Batch[];
  feeHistory: FeeRecord[];
  activities: ActivityItem[];
  setCurrentView: (view: string) => void;
  setSelectedStudentId: (id: string | null) => void;
  setSelectedBatchId: (id: string | null) => void;
  onSendReminder: (studentName: string) => void;
  onSendAllReminders: () => void;
}

export default function DashboardView({
  students,
  batches,
  feeHistory,
  activities,
  setCurrentView,
  setSelectedStudentId,
  setSelectedBatchId,
  onSendReminder,
  onSendAllReminders
}: DashboardViewProps) {
  
  // Calculate dynamic metrics
  const totalStudents = students.length;
  
  const totalCollected = feeHistory
    .filter(f => f.status === 'Paid')
    .reduce((sum, current) => sum + current.amount, 0);

  const totalOutstanding = students
    .filter(s => s.feeStatus === 'Due' || s.feeStatus === 'Overdue')
    .reduce((sum, s) => sum + s.monthlyFee, 0);

  const dueStudentsCount = students.filter(s => s.feeStatus === 'Due' || s.feeStatus === 'Overdue').length;

  // Filter out due and overdue students for reminders
  const feeReminders = students.filter(s => s.feeStatus === 'Due' || s.feeStatus === 'Overdue');

  const handleMarkAttendance = (batchId: string) => {
    setSelectedBatchId(batchId);
    setCurrentView('attendance');
  };

  const handleStudentDetails = (studentId: string) => {
    setSelectedStudentId(studentId);
    setCurrentView('student_details');
  };

  return (
    <div id="dashboard-view-container" className="space-y-6">
      {/* Metrics Bento Grid */}
      <section id="metrics-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric Card 1: Total Students */}
        <div 
          id="metric-total-students"
          onClick={() => setCurrentView('students')}
          className="bg-art-card rounded-xl border border-art-border p-5 shadow-lg hover:border-art-accent/40 hover:shadow-2xl cursor-pointer transition-all flex flex-col gap-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-art-accent/5 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Total Students</span>
            <div className="p-1.5 bg-white/5 border border-white/10 text-art-accent rounded-md">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">{totalStudents}</span>
            <span className="text-xs text-art-accent flex items-center font-semibold font-mono">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +12%
            </span>
          </div>
        </div>

        {/* Metric Card 2: Fees Collected */}
        <div 
          id="metric-fees-collected"
          onClick={() => setCurrentView('fees')}
          className="bg-art-card rounded-xl border border-art-border p-5 shadow-lg hover:border-art-accent/40 hover:shadow-2xl cursor-pointer transition-all flex flex-col gap-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-art-accent/5 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Fees Collected</span>
            <div className="p-1.5 bg-white/5 border border-white/10 text-art-accent rounded-md">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">₹{totalCollected.toLocaleString('en-IN')}</span>
            <span className="text-xs text-art-accent flex items-center font-semibold font-mono">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +8%
            </span>
          </div>
        </div>

        {/* Metric Card 3: Fees Due */}
        <div 
          id="metric-fees-due"
          onClick={() => setCurrentView('fees')}
          className="bg-art-card rounded-xl border border-art-border p-5 shadow-lg hover:border-red-500/30 hover:shadow-2xl cursor-pointer transition-all flex flex-col gap-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-red-500/5 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Outstanding Fees</span>
            <div className="p-1.5 bg-red-950/20 border border-red-900/30 text-red-400 rounded-md">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-red-500 font-mono">₹{totalOutstanding.toLocaleString('en-IN')}</span>
            <span className="text-xs text-white/40 font-mono">({dueStudentsCount} students)</span>
          </div>
        </div>

        {/* Metric Card 4: Daily Batches */}
        <div 
          id="metric-daily-batches"
          onClick={() => setCurrentView('attendance')}
          className="bg-art-card rounded-xl border border-art-border p-5 shadow-lg hover:border-art-accent/40 hover:shadow-2xl cursor-pointer transition-all flex flex-col gap-2 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-art-accent/5 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-300" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Today's Classes</span>
            <div className="p-1.5 bg-white/5 border border-white/10 text-art-accent rounded-md">
              <CalendarDays className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-white font-mono">{batches.length}</span>
            <span className="text-xs text-white/40 font-mono">batches scheduled</span>
          </div>
        </div>
      </section>

      {/* Main Grid: Reminders and Today's Batches */}
      <div id="dashboard-details-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Area (Cols 1 & 2): Fee Reminders & Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Fee Reminders Card */}
          <div id="upcoming-reminders-card" className="bg-art-card border border-art-border rounded-xl shadow-lg flex flex-col overflow-hidden">
            <div className="p-4 border-b border-art-border flex justify-between items-center bg-white/2">
              <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm">Upcoming Fee Reminders</h3>
              <button 
                onClick={() => setCurrentView('fees')}
                className="text-art-accent font-semibold font-mono text-xs hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-art-border bg-white/2">
                    <th className="p-4 text-xs font-medium text-white/40 uppercase font-mono tracking-wider">Student</th>
                    <th className="p-4 text-xs font-medium text-white/40 uppercase font-mono tracking-wider">Amount</th>
                    <th className="p-4 text-xs font-medium text-white/40 uppercase font-mono tracking-wider">Due Date</th>
                    <th className="p-4 text-xs font-medium text-white/40 uppercase font-mono tracking-wider text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-art-border">
                  {feeReminders.slice(0, 4).map((reminder) => {
                    const studentBatch = batches.find(b => b.id === reminder.batchId);
                    return (
                      <tr 
                        key={reminder.id} 
                        className="hover:bg-white/2 transition-colors"
                      >
                        <td className="p-4 flex items-center gap-3">
                          <button
                            onClick={() => handleStudentDetails(reminder.id)}
                            className="w-8 h-8 rounded-full bg-white/5 text-art-accent flex items-center justify-center font-bold text-xs shrink-0 cursor-pointer border border-white/10 hover:border-art-accent transition-colors"
                          >
                            {reminder.name.split(' ').map(n => n[0]).join('')}
                          </button>
                          <div>
                            <p 
                              onClick={() => handleStudentDetails(reminder.id)}
                              className="font-semibold text-white text-sm hover:text-art-accent hover:underline cursor-pointer"
                            >
                              {reminder.name}
                            </p>
                            <p className="text-xs text-white/40 font-mono">{studentBatch ? studentBatch.name : 'Unassigned'}</p>
                          </div>
                        </td>
                        <td className="p-4 text-sm font-semibold text-white/80 font-mono">₹{reminder.monthlyFee.toLocaleString('en-IN')}</td>
                        <td className="p-4 text-sm text-white/60 font-mono">{reminder.nextDueDate}</td>
                        <td className="p-4 text-right">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider ${
                            reminder.feeStatus === 'Overdue' 
                              ? 'bg-red-950/50 text-red-400 border border-red-900/40' 
                              : 'bg-amber-950/50 text-amber-400 border border-amber-900/40'
                          }`}>
                            {reminder.feeStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {feeReminders.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-sm text-white/30 font-mono">
                        No outstanding fees due! Everyone is up to date.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {feeReminders.length > 0 && (
              <div className="p-4 border-t border-art-border bg-white/2">
                <button 
                  onClick={onSendAllReminders}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-art-accent hover:bg-art-accent-hover text-black font-bold uppercase text-xs tracking-wider rounded-lg transition-colors font-mono cursor-pointer shadow-md"
                >
                  <BellRing className="w-4 h-4 text-black" />
                  <span>Send All Reminders</span>
                </button>
              </div>
            )}
          </div>

          {/* Today's Batches List */}
          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm">Today's Scheduled Batches</h3>
              <button 
                onClick={() => setCurrentView('attendance')}
                className="text-xs text-art-accent font-semibold font-mono hover:underline cursor-pointer"
              >
                Mark Daily Attendance
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {batches.map((batch) => (
                <div 
                  key={batch.id}
                  id={`batch-card-${batch.id}`}
                  className="bg-art-card border border-art-border rounded-xl p-4 shadow-lg flex flex-col gap-3 border-l-4 border-l-art-accent hover:border-l-white/60 hover:shadow-2xl transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-md uppercase font-mono tracking-tight">{batch.name}</h4>
                      <p className="text-xs text-white/40 italic">{batch.teacher}</p>
                    </div>
                    <div className="bg-white/5 text-art-accent border border-white/10 px-2.5 py-1 rounded text-xs font-mono font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{batch.timing}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-1 pt-3 border-t border-art-border">
                    <div className="text-xs text-white/60 font-medium flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-white/30" />
                      <span className="font-mono">{students.filter(s => s.batchId === batch.id).length} Students</span>
                    </div>
                    <button 
                      onClick={() => handleMarkAttendance(batch.id)}
                      className="px-3 py-1.5 border border-art-accent/20 hover:border-art-accent hover:bg-art-accent hover:text-black text-art-accent text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer font-mono"
                    >
                      Mark Attendance
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Area (Col 3): Quick Actions & Recent Activity Timeline */}
        <div className="space-y-6">
          
          {/* Quick Actions Panel */}
          <section id="quick-actions-panel" className="bg-art-card border border-art-border rounded-xl shadow-lg p-5">
            <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {/* Action 1: Add Student */}
              <button 
                onClick={() => setCurrentView('add_student')}
                className="flex flex-col items-center justify-center p-3 gap-2 bg-white/2 hover:bg-white/5 border border-art-border rounded-lg transition-all text-white/80 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 text-art-accent flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-art-accent transition-all">
                  <UserPlus className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold font-mono">Add Student</span>
              </button>

              {/* Action 2: Record Fee */}
              <button 
                onClick={() => setCurrentView('fees')}
                className="flex flex-col items-center justify-center p-3 gap-2 bg-white/2 hover:bg-white/5 border border-art-border rounded-lg transition-all text-white/80 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 text-art-accent flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-art-accent transition-all">
                  <Receipt className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold font-mono">Record Fee</span>
              </button>

              {/* Action 3: Mark Attendance */}
              <button 
                onClick={() => setCurrentView('attendance')}
                className="flex flex-col items-center justify-center p-3 gap-2 bg-white/2 hover:bg-white/5 border border-art-border rounded-lg transition-all text-white/80 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 text-art-accent flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-art-accent transition-all">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold font-mono">Attendance</span>
              </button>

              {/* Action 4: Reports (Settings) */}
              <button 
                onClick={() => setCurrentView('settings')}
                className="flex flex-col items-center justify-center p-3 gap-2 bg-white/2 hover:bg-white/5 border border-art-border rounded-lg transition-all text-white/80 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 text-art-accent flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-art-accent transition-all">
                  <BarChart className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold font-mono">Reports</span>
              </button>
            </div>
          </section>

          {/* Recent Activity Card */}
          <section id="recent-activity-card" className="bg-art-card border border-art-border rounded-xl p-5 shadow-lg flex flex-col">
            <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm mb-4">Recent Activity</h3>
            
            <div className="relative pl-4 flex-grow border-l border-art-border ml-2 space-y-5 py-1">
              {activities.slice(0, 5).map((activity) => (
                <div key={activity.id} className="relative">
                  {/* Decorative dot */}
                  <div className={`absolute -left-[23px] top-1.5 w-3 h-3 rounded-full border-2 border-art-bg ${
                    activity.type === 'payment_received' 
                      ? 'bg-emerald-500' 
                      : activity.type === 'student_added'
                      ? 'bg-art-accent'
                      : activity.type === 'attendance_marked'
                      ? 'bg-blue-400'
                      : 'bg-amber-400'
                  }`} />
                  
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-semibold text-white leading-snug">{activity.title}</p>
                    <p className="text-xs text-white/40 leading-snug italic">{activity.description}</p>
                    <span className="text-[9px] text-white/30 font-mono mt-0.5 flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-white/20" />
                      {activity.time}
                    </span>
                  </div>
                </div>
              ))}
              {activities.length === 0 && (
                <p className="text-center text-sm text-white/30 font-mono py-8">No activities recorded today.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
