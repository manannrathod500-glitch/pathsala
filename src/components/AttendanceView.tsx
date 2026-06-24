import React, { useState, useEffect } from 'react';
import { Check, X, Users, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Student, Batch } from '../types';

interface AttendanceViewProps {
  students: Student[];
  batches: Batch[];
  selectedBatchId: string | null;
  setSelectedBatchId: (id: string | null) => void;
  onSubmitAttendance: (batchId: string, attendance: Record<string, 'Present' | 'Absent'>) => void;
}

export default function AttendanceView({
  students,
  batches,
  selectedBatchId,
  setSelectedBatchId,
  onSubmitAttendance
}: AttendanceViewProps) {
  
  // Choose default batch if none selected
  const activeBatchId = selectedBatchId || (batches.length > 0 ? batches[0].id : '');
  
  // Find current active batch
  const currentBatch = batches.find(b => b.id === activeBatchId);

  // Filter students in the selected batch
  const batchStudents = students.filter(s => s.batchId === activeBatchId);

  // Local state for attendance records mapping studentId -> 'Present' | 'Absent'
  const [attendanceState, setAttendanceState] = useState<Record<string, 'Present' | 'Absent'>>({});

  // Initialize attendance records when the batch changes
  useEffect(() => {
    const initial: Record<string, 'Present' | 'Absent'> = {};
    batchStudents.forEach(s => {
      initial[s.id] = 'Present'; // Default to present
    });
    setAttendanceState(initial);
  }, [activeBatchId, students]);

  const toggleStatus = (studentId: string, status: 'Present' | 'Absent') => {
    setAttendanceState(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleBatchChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBatchId(e.target.value);
  };

  const handleSave = () => {
    if (!activeBatchId) return;
    onSubmitAttendance(activeBatchId, attendanceState);
  };

  return (
    <div id="attendance-view-container" className="space-y-6 text-art-text">
      
      {/* Selection Control Card */}
      <section className="bg-art-card border border-art-border rounded-xl p-5 shadow-lg flex flex-col md:flex-row justify-between items-center gap-4 select-none text-white">
        
        {/* Dropdown label */}
        <div className="flex flex-col gap-1 w-full md:w-auto">
          <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono" htmlFor="batchSelector">
            Active Batch
          </label>
          <select
            id="batchSelector"
            value={activeBatchId}
            onChange={handleBatchChange}
            className="h-10 px-3 pr-8 rounded-lg bg-white/2 border border-white/10 text-sm font-semibold text-white focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none cursor-pointer w-full md:w-64 font-mono"
          >
            {batches.map(b => (
              <option key={b.id} value={b.id} className="bg-art-card text-white">{b.name}</option>
            ))}
          </select>
        </div>

        {/* Batch Info Card */}
        {currentBatch && (
          <div className="flex gap-6 text-sm text-white/50 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-white/30" />
              <div>
                <span className="text-[9px] font-bold uppercase block text-white/40 leading-none font-mono">Class Count</span>
                <span className="font-semibold text-white font-mono text-xs uppercase">{batchStudents.length} Students</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-white/30" />
              <div>
                <span className="text-[9px] font-bold uppercase block text-white/40 leading-none font-mono">Class Timing</span>
                <span className="font-semibold text-white font-mono text-xs uppercase">{currentBatch.timing}</span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-art-accent animate-pulse" />
              <div>
                <span className="text-[9px] font-bold uppercase block text-white/40 leading-none font-mono">Instructor</span>
                <span className="font-semibold text-white font-mono text-xs uppercase">{currentBatch.teacher}</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Main Student Listing Card */}
      <section className="bg-art-card rounded-xl border border-art-border shadow-lg overflow-hidden select-none text-white">
        
        {/* Table Header Area */}
        <div className="p-4 bg-white/2 border-b border-art-border flex justify-between items-center">
          <h3 className="font-semibold text-white font-mono uppercase tracking-wide text-sm">Attendance List - Today</h3>
          <span className="text-xs bg-white/5 border border-white/10 text-art-accent font-bold px-2 py-0.5 rounded-full font-mono">
            Today
          </span>
        </div>

        {/* Desktop Table List */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-art-border bg-white/2">
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Student Name</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Roll Number</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider text-right">Mark Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {batchStudents.map((student) => {
                const isPresent = attendanceState[student.id] === 'Present';
                return (
                  <tr key={student.id} className="hover:bg-white/5 transition-colors border-b border-white/5">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-art-accent flex items-center justify-center font-bold text-xs font-mono">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <p className="font-semibold text-white text-sm">{student.name}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-white/40 font-semibold font-mono">
                      {student.rollNo}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-2">
                        {/* Present Button */}
                        <button
                          onClick={() => toggleStatus(student.id, 'Present')}
                          className={`h-8 px-4 rounded-lg text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1 cursor-pointer border transition-all ${
                            isPresent 
                              ? 'bg-emerald-600 border-emerald-600 text-black shadow-md' 
                              : 'bg-white/2 border-white/10 text-white/50 hover:bg-white/5'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Present</span>
                        </button>
                        
                        {/* Absent Button */}
                        <button
                          onClick={() => toggleStatus(student.id, 'Absent')}
                          className={`h-8 px-4 rounded-lg text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1 cursor-pointer border transition-all ${
                            !isPresent 
                              ? 'bg-red-500 border-red-500 text-white shadow-md' 
                              : 'bg-white/2 border-white/10 text-white/50 hover:bg-white/5'
                          }`}
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Absent</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {batchStudents.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-12 text-center text-sm text-white/30 font-mono">
                    No students currently registered in this batch.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Grid List */}
        <div className="md:hidden block p-4 space-y-3">
          {batchStudents.map((student) => {
            const isPresent = attendanceState[student.id] === 'Present';
            return (
              <div 
                key={student.id} 
                className="bg-art-card border border-white/5 rounded-xl p-4 shadow-md flex items-center justify-between text-white"
              >
                <div>
                  <h4 className="font-bold text-white text-sm font-mono">{student.name}</h4>
                  <p className="text-[10px] text-white/40 font-semibold font-mono mt-0.5">Roll: {student.rollNo}</p>
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() => toggleStatus(student.id, 'Present')}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all border ${
                      isPresent 
                        ? 'bg-emerald-600 border-emerald-600 text-black' 
                        : 'bg-white/2 border-white/10 text-white/40'
                    }`}
                  >
                    <Check className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => toggleStatus(student.id, 'Absent')}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all border ${
                      !isPresent 
                        ? 'bg-red-500 border-red-500 text-white shadow-md' 
                        : 'bg-white/2 border-white/10 text-white/40'
                    }`}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
          {batchStudents.length === 0 && (
            <p className="py-12 text-center text-sm text-white/30 font-mono">
              No students found in this batch.
            </p>
          )}
        </div>

        {/* Bottom submit footer */}
        {batchStudents.length > 0 && (
          <div className="p-4 border-t border-art-border bg-white/2 flex justify-end">
            <button
              onClick={handleSave}
              className="w-full sm:w-auto h-10 px-6 rounded-lg bg-art-accent hover:bg-art-accent-hover font-bold text-xs uppercase tracking-wider font-mono text-black transition-all shadow-md cursor-pointer"
            >
              Submit Attendance ({Object.values(attendanceState).filter(v => v === 'Present').length} Present)
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
