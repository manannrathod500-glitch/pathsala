import React, { useState } from 'react';
import { 
  IndianRupee, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  BellRing, 
  Receipt,
  CheckCircle
} from 'lucide-react';
import { Student, Batch, FeeRecord } from '../types';

interface FeesViewProps {
  students: Student[];
  batches: Batch[];
  feeHistory: FeeRecord[];
  onRecordPayment: (studentId: string, amount: number) => void;
  onSendReminder: (studentName: string) => void;
}

export default function FeesView({
  students,
  batches,
  feeHistory,
  onRecordPayment,
  onSendReminder
}: FeesViewProps) {
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('');

  // Calculate dynamic stats
  const totalCollected = feeHistory
    .filter(f => f.status === 'Paid')
    .reduce((sum, curr) => sum + curr.amount, 0);

  const outstandingStudents = students.filter(s => s.feeStatus === 'Due' || s.feeStatus === 'Overdue');
  
  const totalOutstanding = outstandingStudents
    .reduce((sum, curr) => sum + curr.monthlyFee, 0);

  // Filter out due / overdue students for listing
  const filteredOutstanding = outstandingStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBatch = selectedBatch === '' || student.batchId === selectedBatch;
    
    return matchesSearch && matchesBatch;
  });

  return (
    <div id="fees-view-container" className="space-y-6 text-art-text">
      {/* Metrics Row */}
      <section id="fees-metrics" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1: Collected */}
        <div className="bg-art-card border border-art-border rounded-xl p-5 shadow-lg flex items-center justify-between text-white">
          <div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">Collected (This Month)</span>
            <p className="text-3xl font-bold text-emerald-400 mt-1 font-mono">₹{totalCollected.toLocaleString('en-IN')}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-950/40 border border-emerald-900/30 flex items-center justify-center text-emerald-400 shadow-inner">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 2: Outstanding */}
        <div className="bg-art-card border border-art-border rounded-xl p-5 shadow-lg flex items-center justify-between text-white">
          <div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">Outstanding Dues</span>
            <p className="text-3xl font-bold text-red-400 mt-1 font-mono">₹{totalOutstanding.toLocaleString('en-IN')}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-red-950/40 border border-red-900/30 flex items-center justify-center text-red-400 shadow-inner">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 3: Active invoices */}
        <div className="bg-art-card border border-art-border rounded-xl p-5 shadow-lg flex items-center justify-between text-white">
          <div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">Pending Dues Ledger</span>
            <p className="text-3xl font-bold text-white mt-1 font-mono">{outstandingStudents.length}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-art-accent shadow-inner">
            <Receipt className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Action Required Listing Card */}
      <section id="due-fees-ledger" className="bg-art-card rounded-xl border border-art-border shadow-lg overflow-hidden select-none text-white">
        
        {/* Card Header & Inline filters */}
        <div className="p-5 border-b border-art-border flex flex-col md:flex-row gap-4 items-center justify-between bg-white/2">
          <div>
            <h3 className="font-bold text-white font-mono uppercase tracking-wide text-sm">Action Required</h3>
            <p className="text-xs text-white/40 mt-0.5 italic">Students with outstanding or past due invoices.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search outstanding names..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-9 pl-8 pr-3 rounded-lg bg-white/2 border border-white/10 text-xs focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all placeholder-white/20 text-white font-mono"
              />
            </div>

            {/* Batch selector */}
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="h-9 px-2.5 rounded-lg bg-white/2 border border-white/10 text-xs text-white focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none cursor-pointer font-mono"
            >
              <option value="" className="bg-art-card text-white">All Batches</option>
              {batches.map(b => (
                <option key={b.id} value={b.id} className="bg-art-card text-white">{b.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-art-border bg-white/2">
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Student</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Class Batch</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Due Amount</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Due Date</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredOutstanding.map((student) => {
                const batch = batches.find(b => b.id === student.batchId);
                return (
                  <tr key={student.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6">
                      <p className="font-semibold text-white text-sm">{student.name}</p>
                      <p className="text-[10px] text-white/40 font-mono">Roll: {student.rollNo}</p>
                    </td>
                    <td className="py-4 px-6 text-sm text-white/70 font-mono">
                      {batch ? batch.name : 'Unassigned'}
                    </td>
                    <td className="py-4 px-6 text-sm font-bold text-white font-mono">
                      ₹{student.monthlyFee.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-6 text-sm text-white/60 font-mono">
                      {student.nextDueDate}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider font-mono ${
                        student.feeStatus === 'Overdue' 
                          ? 'bg-red-950/50 text-red-400 border border-red-900/40' 
                          : 'bg-amber-950/50 text-amber-400 border border-amber-900/40'
                      }`}>
                        {student.feeStatus}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => onSendReminder(student.name)}
                          className="px-2.5 py-1 bg-white/2 border border-white/10 hover:bg-white/5 text-white/80 rounded text-[10px] font-bold font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                        >
                          <BellRing className="w-3.5 h-3.5 text-art-accent" />
                          <span>Remind</span>
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Mark ₹${student.monthlyFee} paid for ${student.name}?`)) {
                              onRecordPayment(student.id, student.monthlyFee);
                            }
                          }}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-black font-bold rounded text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                        >
                          <CheckCircle className="w-3.5 h-3.5 text-black" />
                          <span>Mark Paid</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredOutstanding.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-white/30 font-mono">
                    No outstanding accounts matching your current search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Touch-Friendly Card List */}
        <div className="md:hidden block p-4 space-y-4">
          {filteredOutstanding.map((student) => {
            const batch = batches.find(b => b.id === student.batchId);
            return (
              <div 
                key={student.id} 
                className="bg-art-card border border-white/5 rounded-xl p-4 shadow-md flex flex-col gap-3 text-white"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-white text-base leading-snug font-mono">{student.name}</h4>
                    <p className="text-xs text-white/40 font-medium">{batch ? batch.name : 'Unassigned'}</p>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider font-mono ${
                    student.feeStatus === 'Overdue' 
                      ? 'bg-red-950/50 text-red-400 border border-red-900/40' 
                      : 'bg-amber-950/50 text-amber-400 border border-amber-900/40'
                  }`}>
                    {student.feeStatus}
                  </span>
                </div>

                <div className="flex justify-between items-baseline py-1 border-b border-white/5 pb-2">
                  <span className="text-[10px] text-white/40 font-mono uppercase">Pending Tuition</span>
                  <span className="text-lg font-bold text-white font-mono">₹{student.monthlyFee.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center pt-1 gap-2">
                  <p className="text-xs text-white/40 font-mono">
                    Due: <span className="font-semibold text-white/70">{student.nextDueDate}</span>
                  </p>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => onSendReminder(student.name)}
                      className="p-1.5 border border-white/10 hover:bg-white/5 rounded-lg text-white/70 cursor-pointer"
                      title="Send Reminder SMS"
                    >
                      <BellRing className="w-4 h-4 text-art-accent" />
                    </button>
                    <button
                      onClick={() => onRecordPayment(student.id, student.monthlyFee)}
                      className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-black font-bold rounded-lg text-xs font-mono uppercase cursor-pointer"
                    >
                      Record Pay
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {filteredOutstanding.length === 0 && (
            <p className="py-12 text-center text-sm text-white/30 font-mono">
              No outstanding dues matching current search.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
